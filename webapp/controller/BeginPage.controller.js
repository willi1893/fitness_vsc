sap.ui.define([
	"myfitness/fitnessvsc/controller/BaseController"
], function (
	Controller
) {
	"use strict";

	return Controller.extend("myfitness.fitnessvsc.controller.BeginPage", {


		onInit: function () {
			var oList = this.byId("membersTable");
			this._oList = oList;
/*			this.getView().addEventDelegate({
				onBeforeFirstShow: function () {
					this.getOwnerComponent().oListSelector.setBoundMasterList(this._oList);
				}.bind(this)
			}); */
			//this.getRouter().getRoute("beginPage").attachPatternMatched(this._onListMatched, this);
			this.getRouter().attachBypassed(this.onBypassed, this);
		},

/*		_navigateToMemberOverview: function (sMemberId, bReplace) {
			this.getRouter().navTo("midPage", {
				memberId: sMemberId,
				tab: "overview"
			}, {}, bReplace);
		},
		*/
/*		_showMemberOverview: function (oItem) {

			var sMemberId = oItem.getBindingContext().getProperty("MemberId");
			this._navigateToMemberOverview(sMemberId, true);
		},
		*/

		getRouter: function () {
			return sap.ui.core.UIComponent.getRouterFor(this);
		},

		onCreateButtonPress: function () {
			this.getRouter().navTo("createMemberData");
		},

		/*onColumnListItemPress: function (oEvent) {
			debugger;
			this._showMemberOverview(oEvent.getParameter("listItem") || oEvent.getSource());
		},
		*/

		onColumnListItemPress: function(oEvent) {
			var sMemberId = oEvent.getSource().getBindingContext().getProperty("MemberId");
			this.getOwnerComponent().getRouter().navTo("midPage", {
				memberId: sMemberId
			});
		},

		onBypassed: function () {
			this._oList.removeSelections(true);
		},

		/* _onListMatched: function () {
			this.getListSelector().oWhenListLoadingIsDone.then(
				function (mParams) {
					if (mParams.list.getMode() === "None") {
						return;
					}
					var sObjectId = mParams.firstListitem.getBindingContext().getProperty("Carrid");
					this._navigateToMemberOverview(sObjectId, true);
				}.bind(this)
			);
		}, */
	});
});