const BlockType = require('../../extension-support/block-type');
const ArgumentType = require('../../extension-support/argument-type');

const GESTURES = ['tap', 'toss', 'roll', 'spin', 'shake', 'hit'];

class Ball2Extension {
    constructor(runtime) {
        this.runtime = runtime;
        this.lastGesture = '';
        this.lastSeen = Object.create(null);
    }

    getInfo() {
        return {
            id: 'ball2',
            name: 'Ball2',

            blocks: [
                {
                    opcode: 'whenGesture',
                    blockType: BlockType.HAT,
                    text: 'when ball [GESTURE] detected',
                    isEdgeActivated: false,
                    arguments: {
                        GESTURE: {
                            type: ArgumentType.STRING,
                            menu: 'gestures',
                            defaultValue: 'tap'
                        }
                    }
                },
                {
                    opcode: 'detectedRecently',
                    blockType: BlockType.BOOLEAN,
                    text: 'ball detected [GESTURE] recently?',
                    arguments: {
                        GESTURE: {
                            type: ArgumentType.STRING,
                            menu: 'gestures',
                            defaultValue: 'tap'
                        }
                    }
                },
                {
                    opcode: 'getLastGesture',
                    blockType: BlockType.REPORTER,
                    text: 'last ball gesture'
                }
            ],

            menus: {
                gestures: {
                    acceptReporters: false,
                    items: GESTURES
                }
            }
        };
    }

    // placeholder for Ayush's code
    receiveBallEvent(event) {
        if (!event || !GESTURES.includes(event.eventType)) return;

        const gesture = event.eventType;

        this.lastGesture = gesture;
        this.lastSeen[gesture] = Date.now();

        this.runtime.startHats('ball2_whenGesture', {
            GESTURE: gesture
        });
    }

    whenGesture() {
        return true;
    }

    detectedRecently(args) {
        const timestamp = this.lastSeen[args.GESTURE];

        return timestamp !== undefined &&
            Date.now() - timestamp < 300;
    }

    getLastGesture() {
        return this.lastGesture;
    }
}

module.exports = Ball2Extension;