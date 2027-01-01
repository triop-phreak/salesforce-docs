---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a3ce2d16baf02c9e595d3f2dfb08a943a6bec355b5e1dd36b08f9456a3672aa
title: Enable Additional Decimal Places in Calculations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_enable_additional_decimal_places_in_calculations_167071.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_enable_additional_decimal_places_in_calculations_167071.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d055becda22d91c6044349bddf84fd6b72e13c04b1823635fc678ef7aae6f9a0
description: To enable multiple decimal places in usage-based pricing, you must change the cpq-base-grid template. The changes applied to the grid template apply to all its child templates. Additionally, this template sets the correct decimal separator based on the customer location and currency and displays the appropriate decimal separator when calculating the Monthly Recurring Charges (MRC) and Non-Recurring Charges (NRC).
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Enable Additional Decimal Places in Calculations

To enable multiple decimal places in usage-based pricing, you must change the **cpq-base-grid** template. The changes applied to the grid template apply to all its child templates. Additionally, this template sets the correct decimal separator based on the customer location and currency and displays the appropriate decimal separator when calculating the Monthly Recurring Charges (MRC) and Non-Recurring Charges (NRC).

For calculating charges on products, typically, two decimal places are used in the calculations. But, in the Industries CPQ Cart, you can use additional decimal places for calculating one-time and recurring charges of your products in usage-based pricing. This feature is useful in calculating the prices of products marked with four decimal places.

For example, a customer wants to purchase 10 GB Internet data for which you apply charges based on per-unit price. If the per-unit charge is .0020 Cents per MB, you can calculate the data charges accurately using the additional decimal places.

1. Clone the cpq-base-grid Template.
2. Clone the cpq-base-grid Layout.
3. Enable the cpq-base-grid-currency-filter Layout.

## Clone the cpq-base-grid Template

As the first step to enable multiple decimal places in usage-based pricing, clone the cpq-base-grid template.

1. Log into Salesforce.
2. Go to the Vlocity App Launcher, search for **Vlocity Templates** and open it.
    
    The Vlocity templates page opens.
3. Search for **cpq-base-grid** template and expand it.
4. Click on a version that you want to clone.
    
    The cpq-base-grid template opens.
5. Click **Clone**.
    
    The Clone Template dialog box is displayed.
6. Enter a name for the clone template, for example, cpq-base-grid-currency-filter.
7. Enter a name in the **Author** field.
8. Click **Clone**.
    
    A confirmation message appears saying that the template is cloned successfully.
9. In the cloned template container, click the **JS** tab and copy and paste the following code:
    
    ```
    // Override default currency filter to support 4-digits
    vlocity.cardframework.registerModule.filter("currency", ['$rootScope', 'ISO_CURRENCY_INFO', function($rootScope, ISO_CURRENCY_INFO) {
    // Filter defaults
    const defaultCurrencyCode = 'EUR';
    const defaultFraction = 2;
    return function (input, currencyInfo) {
    if (input === undefined || input === null || input === '') {
    return '';}
    let fraction = defaultFraction;
    if (String(input).includes('.')) {
    const fractionStr = String(input).split('.').pop();
    // when the fraction is more then 2 digits and those digits are not 0s then display these digits in the UI// 
    otherwise display as a normal currency (2 digits)
    if (fractionStr.length > 2 && fractionStr.substr(2) !== '00') {
    fraction = 4;
    }
    }
    const isoCurrencyCode = (currencyInfo && currencyInfo.expression) || ($rootScope.vlocity && $rootScope.vlocity.userCurrency) || defaultCurrencyCode;
    const currencySymbol = (currencyInfo && currencyInfo.isSymbol && currencyInfo.expression) || ISO_CURRENCY_INFO[isoCurrencyCode].text;
    const currencyDecimal = ISO_CURRENCY_INFO[isoCurrencyCode].decimal ? ISO_CURRENCY_INFO[isoCurrencyCode].decimal : '.';
    const currencyGroup = ISO_CURRENCY_INFO[isoCurrencyCode].group ? ISO_CURRENCY_INFO[isoCurrencyCode].group : ','
    const [number, decimalFraction] = parseFloat(input).toFixed(fraction).split('.');
    return currencySymbol + ' ' +
    number.replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1' + 
    currencyGroup) +
    currencyDecimal + decimalFraction;
    };
    }]);
    ```
10. Click **Save**.
    
    The cloned template now has the four-digit currency calculation information.

## Clone the cpq-base-grid Layout

As the second step to enable multiple decimal places in usage-based pricing, clone the cpq-base-grid-layout.

1. On the Vlocity App Launcher, search for **Vlocity Cards** and open it.
2. Search for **cpq-base-grid** and click on the arrow to expand it.
3. Click on a cpq-base-grid layout version.
4. Click **Clone**.
    1. Enter a name in the **Layout Name** field, for example, cpq-base-grid currency filter.
    2. Select **Layout** in the Layout Type field.
    3. Enter a name in the **Layout Author** field.
    4. Click **Save**.
5. In the **Template** field, select the template that you cloned in the previous procedure, for example, **cpq-base-grid-currency-filter**.
6. Save the layout.
    
    To enable additional decimal places in calculations, you must specify the layout name that you cloned in the Visualforce HybridCPQ page.

## Enable the cpq-base-grid-currency-filter Layout

As the second step to enable multiple decimal places in usage-based pricing, enable the cpq-base-grid-currency layout in the Visualforce HybridCPQ page.

1. Go to Setup.
2. In the Quick Find box, enter Visuaforce.
3. Click **Visualforce Pages** in the search results.
4. Find the **HybridCPQ** page. To narrow down your search, click on the alphabet 'H'.
    
    ![The HybridCPQ page highlighted in the list of Visualforce pages](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/screenshot_2020_02_05_at_2_05_16_pm.png)
5. Click **HybridCPQ**.
    
    The Visualforce HybridCPQ page opens.
6. To update the layout name, replace `cpq-base-grid` with the layout name you cloned for the currency filter, for example, cpq-base-grid-currency-filter.
    
    ![​cpq-base-grid​ layout replaced with the cloned layout for the currency filter, for example, ​cpq-base-grid-currency-filter​​](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/screenshot_2020_02_05_at_12_04_26_pm.png)
7. Click **Save**.