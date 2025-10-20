sap.ui.define([
    "myfitness/fitnessvsc/controller/BaseController",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox"
], function (BaseController,
    JSONModel,
    MessageBox
    ) {
    "use strict";

    return BaseController.extend("myfitness.fitnessvsc.controller.MemberObjectPage", {
        onInit: function (oEvent) {

            var oModel = new JSONModel({
                editable: false
            });
            this.getView().setModel(oModel, "editMode");

            this.getRouter().getRoute("midPage").attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function (oEvent) {
            debugger;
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

        _setEditMode: function (bEdit) {
            this.getView().getModel("editMode").setProperty("/editable", bEdit);
        },
    });
});