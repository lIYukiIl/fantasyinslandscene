const Cylinder=[];

const SEGMENTS=32;

for(let i=0;i<SEGMENTS;i++){

    const a=i/SEGMENTS*Math.PI*2;
    const b=(i+1)/SEGMENTS*Math.PI*2;

    const x1=Math.cos(a)*0.5;
    const z1=Math.sin(a)*0.5;

    const x2=Math.cos(b)*0.5;
    const z2=Math.sin(b)*0.5;

    //
    // Side
    //

    Cylinder.push(

        x1,-0.5,z1,
        x2,-0.5,z2,
        x2, 0.5,z2,

        x1,-0.5,z1,
        x2, 0.5,z2,
        x1, 0.5,z1

    );

    //
    // Top
    //

    Cylinder.push(

        0,0.5,0,

        x2,0.5,z2,

        x1,0.5,z1

    );

    //
    // Bottom
    //

    Cylinder.push(

        0,-0.5,0,

        x1,-0.5,z1,

        x2,-0.5,z2

    );

}

export default Cylinder;