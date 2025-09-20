enum RadioMessage {
    message1 = 49434,
    wee = 51942,
    hty = 26183,
    scarico = 34017
}
radio.onReceivedString(function (receivedString) {
    basic.showLeds(`
        # . . # .
        . # . . .
        . . . # .
        . # . . .
        . . . . .
        `)
})
basic.showString("LIOS")
basic.showString("BROOM BROOM")
for (let index = 0; index < 4; index++) {
    basic.showLeds(`
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        `)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        `)
}
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        radio.sendMessage(RadioMessage.scarico)
    } else {
        bitbot.bbEnableBluetooth(BBBluetooth.btEnable)
    }
})
