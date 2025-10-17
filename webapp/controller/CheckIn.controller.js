sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (
    Controller,
    MessageToast
) {
    "use strict";

    return Controller.extend("myfitness.fitnessvsc.controller.CheckIn", {

        onInit: function () {

            var oLabel = this.getView().byId("idLabel");
            var result = this._GetClock();
            oLabel.setText(result);
            var that = this;
            setInterval(function () {
                var result = that._GetClock();
                oLabel.setText(result);
            }, 1000);

        },

        onButtonCheckInPress: function () {
            var oDataModel = this.getView().getModel();
            var sPath = this.getView().getBindingContext().getPath();
            var oObject = this.getView().getBindingContext().getObject();
            
            oObject.CheckedIn = !oObject.CheckedIn;

            oDataModel.update(sPath, oObject, {
                success: function () {
                    MessageToast.show("Check-in status updated successfully.");
                },
                error: function () {
                    MessageToast.show("Error updating check-in status.");
                }
            }); 

//            this._updateCheckin(oDataModel, sPath, oObject).then(function (result) {
//               alert("Check-in successful!");
//            }).catch(function (error) {
//                alert("Check-in failed: " + error);
//            });
        },

        _updateCheckin: function(oDataModel, sPath, oObject) {

            var vPromise = new Promise(function (resolve, reject) {
                setTimeout(function () {
                    resolve("OK");
                }, 2000);
            });

            return vPromise;
        },

        _GetClock: function () {

            var tday = new Array("Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday");
            var tmonth = new Array("January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December");
            var d = new Date();
            var nday = d.getDay(),
                nmonth = d.getMonth(),
                ndate = d.getDate(),
                nyear = d.getYear(),
                nhour = d.getHours(),
                nmin = d.getMinutes(),
                nsec = d.getSeconds(),
                ap;
            if (nhour === 0) {
                ap = " AM";
                nhour = 12;
            } else if (nhour < 12) {
                ap = " AM";
            } else if (nhour == 12) {
                ap = " PM";
            } else if (nhour > 12) {
                ap = " PM";
                nhour -= 12;
            }
            if (nyear < 1000) nyear += 1900;
            if (nmin <= 9) nmin = "0" + nmin;
            if (nsec <= 9) nsec = "0" + nsec;
            var result = "" + tday[nday] + ", " + tmonth[nmonth] + " " + ndate + ", " + nyear + " " + nhour + ":" + nmin + ":" + nsec + ap + "";
            return result;
        }
    });
});