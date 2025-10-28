sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History",
    "sap/ui/core/format/DateFormat",
    "myfitness/fitnessvsc/controller/formatter/Formatter"
], function (Controller, History, DateFormat, Formatter) {
    "use strict";

    return Controller.extend("myfitness.fitnessvsc.controller.BaseController", {
        getRouter: function () {
            return this.getOwnerComponent().getRouter();
        },
        
/*        getListSelector: function() {
            return this.getOwnerComponent().oListSelector;
        },
        */

        getResourceBundle: function () {
            return this.getOwnerComponent().getModel("i18n").getResourceBundle();
        },

        onNavBack: function() {
            var sPreviousHash = History.getInstance().getPreviousHash();
            if (sPreviousHash !== undefined) {
                // The history contains a previous entry
                history.go(-1);
            } else {
                // Otherwise we go backwards with a forward history
                var bReplace = true;
                this.getRouter().navTo("beginPage", {}, {}, bReplace);
            }
        },

        convertDateOutput: function(oDate) {
            return Formatter.convertDateOutput(oDate);

            // if (!oDate) return "";
            // const oDateFormat = DateFormat.getDateInstance({ style: "long" }, sap.ui.getCore().getConfiguration().getLocale());
            // return oDateFormat.format(new Date(oDate));
        },

        convertTimeOutput: function(oTime) {
            return Formatter.convertTimeOutput(oTime);

            // if (!oDate) return "";
            // const oDateFormat = DateFormat.getDateInstance({ style: "long" }, sap.ui.getCore().getConfiguration().getLocale());
            // return oDateFormat.format(new Date(oDate));
        }
    });
});