sap.ui.define([
	"sap/ui/core/format/DateFormat",
	"sap/ca/ui/model/type/Time"
], function(DateFormat,
	Time) {
	"use strict";

	return {
		convertDateOutput: function(oDate) {
			if (!oDate) return "";
			const oDateFormat = DateFormat.getDateInstance({ style: "long" }, sap.ui.getCore().getConfiguration().getLocale());
			return oDateFormat.format(new Date(oDate));
		},

		convertTimeOutput: function(oTime) {
			if (!oTime) return "";
			const oTimeFormat = TimeFormat.getTimeInstance({ style: "medium" }, sap.ui.getCore().getConfiguration().getLocale());
			return oTimeFormat.format(new Time(oTime));
		}
	};
});