const R=92,c=56; const hw=Math.sqrt(R*R-c*c); // half width
const L=100-hw, Rt=100+hw;
const upper=`M${L},100 A${R},${R} 0 0 1 ${Rt},100`, lower=`M${L},100 A${R},${R} 0 0 0 ${Rt},100`;
const vesica=`M${L},100 A${R},${R} 0 0 1 ${Rt},100 A${R},${R} 0 0 1 ${L},100 Z`;
const peas=(f,r=15,s=33)=>[-s,0,s].map(d=>`<circle cx="${100+d}" cy="100" r="${r}" fill="${f}"/>`).join('');
const tilt=x=>`<g transform="rotate(-32 100 100)">${x}</g>`;
const stem=(f,w)=>`<path d="M${Rt},100 q10,-2 14,-12" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>`;
module.exports={
  E_outline:(f,b)=>tilt(`<path d="${vesica}" fill="none" stroke="${f}" stroke-width="3.5"/>${peas(f,13.5)}${stem(f,3.5)}`),
  F_open:(f,b)=>tilt(`<path d="${upper}" fill="none" stroke="${f}" stroke-width="4" stroke-linecap="round"/><path d="${lower}" transform="translate(0,9)" fill="none" stroke="${f}" stroke-width="4" stroke-linecap="round"/>${peas(f,14)}`),
  G_solid:(f,b)=>tilt(`<path d="${vesica}" fill="${f}"/>${peas(b,13)}`),
  H_hairline:(f,b)=>tilt(`<path d="${vesica}" fill="none" stroke="${f}" stroke-width="2"/>${peas('none',14).replace(/fill="none"/g,`fill="none" stroke="${f}" stroke-width="2"`)}`),
};
