import SceneObject from "../core/SceneObject.js";
import Mesh from "../core/Mesh.js";

import Cube from "../geometry/Cube.js";
import Plane from "../geometry/Plane.js";
import Cone from "../geometry/Cone.js";
import Cylinder from "../geometry/Cylinder.js";
import LightBeam from "../geometry/LightBeam.js";

export default class FantasyIslandScene{

    constructor(gl){

        this.gl=gl;

        this.objects=[];

        this.time=0;

        //==============================
        // Ocean
        //==============================

        this.ocean=

            new SceneObject(

                new Mesh(gl,Plane),

                [0.08,0.45,0.85,1.0]

            );

        this.ocean.transform.scale.set(

            120,
            1,
            120

        );

        this.ocean.transform.position.y=-1;

        this.objects.push(

            this.ocean

        );

        //==============================
        // Island
        //==============================

        this.island=

            new SceneObject(

                new Mesh(gl,Plane),

                [0.20,0.72,0.20,1]

            );

        this.island.transform.scale.set(

            24,
            1,
            24

        );

        this.objects.push(

            this.island

        );

        //==============================
        // House
        //==============================

        this.house=

            new SceneObject(

                new Mesh(gl,Cube),

                [0.63,0.42,0.25,1]

            );

        this.house.transform.position.set(

            0,
            0.6,
            0

        );

        this.house.transform.scale.set(

            2.5,
            1.2,
            2.5

        );

        this.house.collider={

            width:2.5,

            depth:2.5

        };

        this.objects.push(

            this.house

        );

        //==============================
        // Roof
        //==============================

        this.roof=

            new SceneObject(

                new Mesh(gl,Cube),

                [0.75,0.12,0.12,1]

            );

        this.roof.transform.position.set(

            0,
            1.55,
            0

        );

        this.roof.transform.scale.set(

            2.8,
            0.45,
            2.8

        );

        this.objects.push(

            this.roof

        );

        //==============================
        // Lighthouse
        //==============================

        this.lighthouse=

            new SceneObject(

                new Mesh(

                    gl,

                    Cylinder

                ),

                [0.95,0.95,0.95,1]

            );

        this.lighthouse.transform.position.set(

            7,
            2,
            7

        );

        this.lighthouse.transform.scale.set(

            1,
            4,
            1

        );

        this.lighthouse.collider={

            width:1,

            depth:1

        };

        this.objects.push(

            this.lighthouse

        );

        //==============================
        // Lighthouse Head
        //==============================

        this.lightHead=

            new SceneObject(

                new Mesh(

                    gl,

                    Cylinder

                ),

                [0.95,0.9,0.2,1]

            );

        this.lightHead.transform.position.set(

            7,
            4.6,
            7

        );

        this.lightHead.transform.scale.set(

            1.2,
            0.5,
            1.2

        );

        this.objects.push(

            this.lightHead

        );

        //==============================
        // Beam
        //==============================

        this.lightBeam=

            new SceneObject(

                new Mesh(

                    gl,

                    LightBeam

                ),

                [1,1,0.7,0.18]

            );

        this.lightBeam.transform.position.set(

            7,
            4.6,
            7

        );

        this.lightBeam.transform.rotation.z=

            Math.PI/2;

        this.objects.push(

            this.lightBeam

        );

        //==============================
        // Sun
        //==============================

        this.sun=

            new SceneObject(

                new Mesh(

                    gl,

                    Cube

                ),

                [1,0.92,0.25,1]

            );

        this.sun.transform.scale.set(

            2,
            2,
            2

        );

        this.objects.push(

            this.sun

        );
                //==============================
        // Trees
        //==============================

        for(let i=0;i<20;i++){

            const x=Math.random()*18-9;
            const z=Math.random()*18-9;

            if(Math.abs(x)<3&&Math.abs(z)<3){

                continue;

            }

            const trunk=

                new SceneObject(

                    new Mesh(

                        gl,

                        Cylinder

                    ),

                    [0.45,0.28,0.15,1]

                );

            trunk.transform.position.set(

                x,

                0.55,

                z

            );

            trunk.transform.scale.set(

                0.25,

                1.1,

                0.25

            );

            this.objects.push(

                trunk

            );

            const leaves=

                new SceneObject(

                    new Mesh(

                        gl,

                        Cone

                    ),

                    [0.08,0.65,0.10,1]

                );

            leaves.transform.position.set(

                x,

                1.8,

                z

            );

            leaves.transform.scale.set(

                1.1,

                2.2,

                1.1

            );

            this.objects.push(

                leaves

            );

        }

        //==============================
        // Windmill Tower
        //==============================

        this.windmillTower=

            new SceneObject(

                new Mesh(

                    gl,

                    Cylinder

                ),

                [0.82,0.82,0.82,1]

            );

        this.windmillTower.transform.position.set(

            -7,

            2,

            -5

        );

        this.windmillTower.transform.scale.set(

            0.6,

            4,

            0.6

        );

        this.objects.push(

            this.windmillTower

        );

        this.windmillBlades=[];

        for(let i=0;i<4;i++){

            const blade=

                new SceneObject(

                    new Mesh(

                        gl,

                        Cube

                    ),

                    [0.93,0.93,0.93,1]

                );

            blade.transform.position.set(

                -7,

                4,

                -5

            );

            blade.transform.rotation.z=

                i*

                Math.PI/2;

            blade.transform.scale.set(

                0.18,

                2.5,

                0.18

            );

            this.windmillBlades.push(

                blade

            );

            this.objects.push(

                blade

            );

        }

        //==============================
        // Dock
        //==============================

        for(let i=0;i<8;i++){

            const dock=

                new SceneObject(

                    new Mesh(

                        gl,

                        Cube

                    ),

                    [0.55,0.35,0.16,1]

                );

            dock.transform.position.set(

                11+i,

                -0.55,

                0

            );

            dock.transform.scale.set(

                1,

                0.18,

                1

            );

            this.objects.push(

                dock

            );

        }

    }

    update(deltaTime){

        this.time+=deltaTime;

        //
        // Ocean
        //

        this.ocean.transform.position.y=

            -1+

            Math.sin(

                this.time*

                0.001

            )*

            0.05;

        //
        // Sun
        //

        const angle=

            this.time*

            0.00015;

        const radius=30;

        this.sun.transform.position.set(

            Math.cos(angle)*radius,

            8+

            Math.sin(angle)*10,

            Math.sin(angle)*radius

        );

        //
        // Lighthouse
        //

        this.lightBeam.transform.rotation.y=

            angle*5;

        //
        // Windmill
        //

        for(const blade of this.windmillBlades){

            blade.transform.rotation.z+=

                deltaTime*

                0.004;

        }

    }

}
