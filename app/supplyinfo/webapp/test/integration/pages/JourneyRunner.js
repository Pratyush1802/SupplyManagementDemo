sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"supplyinfo/test/integration/pages/BanksList",
	"supplyinfo/test/integration/pages/BanksObjectPage"
], function (JourneyRunner, BanksList, BanksObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('supplyinfo') + '/test/flp.html#app-preview',
        pages: {
			onTheBanksList: BanksList,
			onTheBanksObjectPage: BanksObjectPage
        },
        async: true
    });

    return runner;
});

