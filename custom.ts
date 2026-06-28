//% color="#1A73E8" icon="\uf293" block="BBA Bluetooth"
namespace bbaBluetooth {
    let initialized = false;
    let lastReceivedData = "";

    /**
     * Initializes the built-in antenna of the micro:bit V2 on a specific channel.
     * @param channel The radio channel (0-255), eg: 7
     */
    //% block="initialize built-in BLE on channel %channel"
    //% channel.min=0 channel.max=255 channel.defl=7
    export function initBle(channel: number): void {
        if (initialized) return;
        radio.setGroup(channel);
        initialized = true;

        // Background listener for the built-in antenna
        radio.onReceivedString(function (receivedString: string) {
            lastReceivedData = receivedString.trim();
        });
    }

    /**
     * Sends custom text via the built-in antenna.
     */
    //% block="send text via BLE %text"
    export function sendBleString(text: string): void {
        if (!initialized) initBle(7); // Auto-init on channel 7 if forgotten
        radio.sendString(text);
    }

    /**
     * Sends a specific command/code via the built-in antenna.
     * @param code The code to send, eg: "CMD_START"
     */
    //% block="send code %code via BLE"
    export function sendBleCode(code: string): void {
        if (!initialized) initBle(7);
        radio.sendString(code);
    }

    /**
     * Runs specific code when a matching command/code is received via the built-in antenna.
     * @param command The expected code/text, eg: "LED_ON"
     */
    //% block="on BLE code received %command"
    export function onBleCodeReceived(command: string, handler: () => void): void {
        control.inBackground(function () {
            while (true) {
                if (lastReceivedData == command) {
                    lastReceivedData = ""; // Clear after execution to avoid loops
                    handler();
                }
                basic.pause(30);
            }
        });
    }

    /**
     * Sends text to BOTH standard USB Serial and the built-in antenna simultaneously.
     */
    //% block="send to Serial and BLE %text"
    export function sendToSerialAndBle(text: string): void {
        // Write to USB serial (standard computer console)
        serial.writeLine(text);
        // Write to internal antenna
        if (!initialized) initBle(7);
        radio.sendString(text);
    }
}
