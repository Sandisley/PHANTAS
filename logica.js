function toggleTestPanel(){
  var p=document.getElementById('test-panel');
  p.style.display=p.style.display==='none'?'block':'none';
}
function applyTestMode(){
  var god=document.getElementById('t-god').checked;
  var spd=parseInt(document.getElementById('t-spd').value)/10;
  var pdmg=parseInt(document.getElementById('t-pdmg').value)/10;
  var php=parseInt(document.getElementById('t-php').value);
  window._TEST_GOD=god;
  window._TEST_ONEHIT=document.getElementById('t-onehit').checked;
  window._TEST_SPD=spd;
  window._DIFF_PDMG=pdmg*20; // el sistema usa /20
  if(typeof P!=='undefined'&&P){
    if(P.mhp!==php){P.mhp=php;P.hp=Math.min(P.hp,php);}
    if(god&&P.ifr<999)P.ifr=999999;
  }
}
function healPlayer(){
  if(typeof P!=='undefined'&&P){P.hp=P.mhp;if(typeof updateHUD==='function')updateHUD();}
}
function teleportToBoss(){
  if(typeof boss!=='undefined'&&boss&&typeof P!=='undefined'){
    P.wx=boss.wx-200;P.wy=boss.wy;P.vx=0;P.vy=0;
  }
}
function applyBossHP(val){
  if(typeof boss!=='undefined'&&boss){boss.hp=parseInt(val);}
}
function applyBossMaxHP(val){
  if(typeof boss!=='undefined'&&boss){boss.mhp=parseInt(val);}
  BOSS_MAX_HP=parseInt(val);
}
function forceBossPhase(ph){
  if(typeof boss==='undefined'||!boss)return;
  if(ph===2){boss.hp=Math.min(boss.hp,BOSS_PHASE2_HP-1);document.getElementById('t-bhp').value=boss.hp;document.getElementById('t-bhp-val').textContent=boss.hp;}
  if(ph===3){boss.hp=Math.min(boss.hp,BOSS_PHASE3_HP-1);document.getElementById('t-bhp').value=boss.hp;document.getElementById('t-bhp-val').textContent=boss.hp;}
  if(ph===1){boss.hp=Math.min(boss.hp,BOSS_MAX_HP);document.getElementById('t-bhp').value=boss.hp;document.getElementById('t-bhp-val').textContent=boss.hp;}
}
function killBossInstant(){
  if(typeof boss!=='undefined'&&boss&&typeof _bossKill==='function'){boss.hp=0;_bossKill();}
}
function killAllEnemies(){
  if(typeof enemies!=='undefined'){
    enemies.forEach(function(e){e.hp=0;});
  }
}
function spawnTestEnemy(){
  if(typeof P==='undefined'||typeof enemies==='undefined')return;
  enemies.push({type:'sombra',ab:'sombra',ab2:null,col:'#7c3aed',
    wx:P.wx+150,wy:P.wy,vx:0,vy:0,w:36,h:48,hp:50,mhp:50,
    pts:0,ifr:0,acd:0,face:-1,gr:124,gg:58,gb:237,onG:false});
}
// Loop de testeo — mantiene God Mode activo
setInterval(function(){
  if(window._TEST_GOD&&typeof P!=='undefined'&&P){
    if(P.ifr<9999)P.ifr=9999;
  }
  // Aplicar velocidad de test
  if(window._TEST_SPD&&typeof SPD!=='undefined'){
    // La velocidad se aplica inline en el loop — usamos _SHOP_SPD como override
    window._SHOP_SPD=window._TEST_SPD;
  }
  // Sincronizar slider de HP del boss
  if(typeof boss!=='undefined'&&boss){
    var sl=document.getElementById('t-bhp');
    var vl=document.getElementById('t-bhp-val');
    if(sl&&vl){sl.value=boss.hp;vl.textContent=Math.round(boss.hp);}
  }
},100);

// ═════ TEST: DAR HABILIDADES ═════
function testGiveAbility(ab){
  if(typeof curAb === 'undefined' || typeof abilUses === 'undefined') return;
  
  curAb = ab;
  abilUses = 99;
  
  if(typeof ABILS !== 'undefined' && ABILS[ab]){
    var abn = document.getElementById('abn');
    var abi = document.getElementById('abi');
    if(abn) abn.textContent = ABILS[ab].name;
    if(abi) abi.textContent = ABILS[ab].icon;
  }
  
  if(typeof updateAbBar === 'function') updateAbBar();
  if(typeof ftext === 'function') ftext('TEST: ' + ab.toUpperCase(), P.wx, P.wy - 60, '#c084fc');
  
  console.log('Test: Habilidad ' + ab + ' activada con 99 usos');
}

function testRemoveAbility(){
  if(typeof curAb === 'undefined' || typeof abilUses === 'undefined') return;
  
  curAb = 'none';
  abilUses = 0;
  
  if(typeof ABILS !== 'undefined' && ABILS.none){
    var abn = document.getElementById('abn');
    var abi = document.getElementById('abi');
    if(abn) abn.textContent = ABILS.none.name;
    if(abi) abi.textContent = ABILS.none.icon;
  }
  
  if(typeof updateAbBar === 'function') updateAbBar();
  if(typeof ftext === 'function') ftext('TEST: Sin habilidad', P.wx, P.wy - 60, '#c084fc');
  
  console.log('Test: Habilidad removida');
}
// ═════ FIN TEST HABILIDADES ═════