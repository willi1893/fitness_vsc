sap.ui.define([
    "myfitness/fitnessvsc/controller/BaseController",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], function (BaseController,
    JSONModel,
    MessageBox,
    MessageToast
) {
    "use strict";

    return BaseController.extend("myfitness.fitnessvsc.controller.MemberObjectPage", {
        onInit: function (oEvent) {

            this._activateClock();

            var oModel = new JSONModel({
                editable: false
            });
            this.getView().setModel(oModel, "editMode");

            this.getRouter().getRoute("midPage").attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function (oEvent) {

            this.getView().getModel("mainView").setProperty("/layout", "TwoColumnsMidExpanded");

            var oObjectPageLayout = this.byId("idMemberOverviewObjectPageLayout");
            var oObjectPageSection = this.byId("idMemberDetailsObjectPageSection");
            oObjectPageLayout.setSelectedSection(oObjectPageSection);

            var sObjectPath = "/zfs_i_member('" + oEvent.getParameter("arguments").memberId + "')";

            this.getView().bindElement({
                path: sObjectPath
            });
        },

        onEditButtonPress: function (oEvent) {
            this._setEditMode(true);
        },

        onSaveButtonPress: function (oEvent) {

            var oModel = this.getView().getModel();

            if (oModel.hasPendingChanges()) {
                oModel.submitChanges({
                    success: function () {
                        // Handle success
                        sap.m.MessageToast.show("Mitgliedsdaten erfolgreich gespeichert");
                        this._setEditMode(false);
                    }.bind(this),
                    error: function () {
                        // Handle error 
                        sap.m.MessageToast.show("Fehler beim Speichern der Mitgliedsdaten");
                    }.bind(this)
                });
            } else {
                this._setEditMode(false);
            }
        },

        onCancelButtonPress: function (oEvent) {
            var oModel = this.getView().getModel();
            oModel.resetChanges();
            this._setEditMode(false);
        },

        onDeleteButtonPress: function (oEvent) {
            MessageBox.confirm("Dieses Mitglied löschen?", {
                onClose: function (oAction) {
                    if (oAction === MessageBox.Action.OK) {
                        // Perform delete operation
                        var oModel = this.getView().getModel();
                        var oContext = this.getView().getBindingContext();
                        oModel.remove(oContext.getPath(), {
                            success: function () {
                                sap.m.MessageToast.show("Mitglied erfolgreich gelöscht");
                                this.getRouter().navTo("beginPage");
                                this.getView().getModel("mainView").setProperty("/layout", "OneColumn");
                            }.bind(this),
                            error: function () {
                                sap.m.MessageToast.show("Fehler beim Löschen des Mitglieds");
                            }
                        });
                    }
                }.bind(this)
            });
        },

        onCloseButtonPress: function (oEvent) {
            this.getView().getModel("mainView").setProperty("/layout", "OneColumn");
            this.getRouter().navTo("beginPage");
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

        _setEditMode: function (bEdit) {
            this.getView().getModel("editMode").setProperty("/editable", bEdit);
        },

        _activateClock: function () {
            var oLabel = this.getView().byId("idLabel");
            var result = this._GetClock();
            oLabel.setText(result);
            var that = this;
            setInterval(function () {
                var result = that._GetClock();
                oLabel.setText(result);
            }, 1000);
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