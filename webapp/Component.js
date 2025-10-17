sap.ui.define([
    "sap/ui/core/UIComponent",
    "myfitness/fitnessvsc/model/models",
    //"myfitness/fitnessvsc/controller/ListSelector"
], (UIComponent,
    models
) => {
    "use strict";

    return UIComponent.extend("myfitness.fitnessvsc.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // instantiation of the listselector
            //this.oListSelector = new ListSelector();

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();
        }
    });
});