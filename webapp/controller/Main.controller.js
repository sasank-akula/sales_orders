sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter"
], (Controller, Filter) => {
    "use strict";

    return Controller.extend("com.sales.salesorders.controller.Main", {
        onInit() {
        },
    
        onFilterSelect: function (oEvent) {
            const oSelectedTab = oEvent.getParameter("item");
            const sKey = oSelectedTab.getKey();
            var aFilters = []
            if (sKey === "Created") {
                var oFilter = new Filter("Status", "Contains", "SuccessfullyCreated");
                aFilters.push(oFilter);
            }
            else if (sKey === "Processing") {
                var oFilter = new Filter("Status", "Contains", "Processing");
                aFilters.push(oFilter);
            }
            else if (sKey === "Processed") {
                var oFilter = new Filter("Status", "Contains", "Yet to be processed");
                aFilters.push(oFilter);
            }
            else if (sKey === "Error") {
                var oFilter = new Filter("Status", "Contains", "Error");
                aFilters.push(oFilter);
            }
            var oTable = this.byId("idSalesOrdersTable");
            var oBinding = oTable.getBinding("items");
            oBinding.filter(aFilters);
        }
    });
});