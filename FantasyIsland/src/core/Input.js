export default class Input{

    constructor(){

        this.keys={};

        this.mouseDX=0;
        this.mouseDY=0;

        this.pointerLocked=false;

        window.addEventListener(

            "keydown",

            e=>{

                this.keys[
                    e.key.toLowerCase()
                ]=true;

            }

        );

        window.addEventListener(

            "keyup",

            e=>{

                this.keys[
                    e.key.toLowerCase()
                ]=false;

            }

        );

        document.addEventListener(

            "mousemove",

            e=>{

                if(!this.pointerLocked){

                    return;

                }

                this.mouseDX+=
                    e.movementX;

                this.mouseDY+=
                    e.movementY;

            }

        );

        document.addEventListener(

            "pointerlockchange",

            ()=>{

                this.pointerLocked=

                    document.pointerLockElement
                    !==null;

            }

        );

    }

    pressed(key){

        return !!this.keys[
            key.toLowerCase()
        ];

    }

    resetMouse(){

        this.mouseDX=0;
        this.mouseDY=0;

    }

}