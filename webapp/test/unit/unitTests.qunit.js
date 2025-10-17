/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"myfitness/fitness_vsc/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});
