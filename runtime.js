"use strict";
// Zero-dependency browser runtime: loads the published agent network JSON,
// validates inputs against its schema, and executes tools deterministically.
// Optional BYOK LLM endpoint can be configured in the page; no key is stored.
function calculateReward({spend,rewardRatePct,feeRatePct,cap}){
  for(const [k,v] of Object.entries({spend,rewardRatePct,feeRatePct}))
    if(typeof v!=="number"||!(v>=0)) throw new Error(k+" must be a non-negative number");
  let gross=spend*rewardRatePct/100;
  if(typeof cap==="number"&&cap>0) gross=Math.min(gross,cap);
  const fee=spend*feeRatePct/100;
  return {gross:+gross.toFixed(2),fee:+fee.toFixed(2),net:+(gross-fee).toFixed(2),
    note:gross-fee>0?"Net positive after fees.":"Fees eat the reward — headline rate is misleading."};
}
async function loadNetwork(url="networks/card-rewards.json"){
  const r=await fetch(url); if(!r.ok) throw new Error("network fetch "+r.status);
  return r.json();
}
if(typeof window!=="undefined") window.OpenAgenticWeb={calculateReward,loadNetwork};
if(typeof module!=="undefined") module.exports={calculateReward};
