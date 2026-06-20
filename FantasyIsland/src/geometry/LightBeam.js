const LightBeam=[];

const SEGMENTS=32;

const RADIUS=1.2;

const LENGTH=8.0;

for(let i=0;i<SEGMENTS;i++){

    const a=i/SEGMENTS*Math.PI*2;
    const b=(i+1)/SEGMENTS*Math.PI*2;

    const x1=Math.cos(a)*RADIUS;
    const y1=Math.sin(a)*RADIUS;

    const x2=Math.cos(b)*RADIUS;
    const y2=Math.sin(b)*RADIUS;

    LightBeam.push(

        0,0,0,

        LENGTH,x1,y1,

        LENGTH,x2,y2

    );

}

export default LightBeam;