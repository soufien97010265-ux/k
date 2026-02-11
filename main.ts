bluetooth.onBluetoothConnected(function () {
    basic.showString("c")
})
bluetooth.onBluetoothDisconnected(function () {
    basic.showString("d")
})
bluetooth.onUartDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    bluetooth.startLEDService()
})
basic.forever(function () {
	
})
