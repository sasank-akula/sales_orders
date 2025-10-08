/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["com/sales/salesorders/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
