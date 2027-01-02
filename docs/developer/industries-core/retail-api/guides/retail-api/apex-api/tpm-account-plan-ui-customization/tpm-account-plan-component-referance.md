---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ced014d369b4939114d5cfb443678c4ea017f894ab03f9b64ebc8b92e8d341c3
title: Account Plan LWC Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tpm-account-plan-ui-customization/tpm-account-plan-component-referance.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-account-plan-component-referance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23463ca0bfab8e1533ee2dd012b00058c56f50bc5f08ab47557dfcec2fa46059
products:
  - Consumer Goods
---

# Account Plan LWC Reference

The `tpm-account-plan` LWC is a service component that loads a TPM account plan, exposing methods to update the account plan state, and events to keep all UI components of the account plan page in sync when the account plan state changes.

**important:** The content in this Consumer Goods Cloud Trade Promotion Management documentation is confidential and may be viewed only by customers or partners as authorized by Salesforce, and copying and further distribution is prohibited without prior written consent from Salesforce. The content is the highly confidential and proprietary information of Salesforce and is protected under the confidentiality obligations of your Agreement with Salesforce. Accordingly, the content may be used only as necessary in order to implement the Consumer Goods Cloud Trade Promotion Management functionality.

## Properties

`account-plan-id`: Id. Required. The ID of the account plan record to load.

## Namespace


```nolang
cgcloud
```

## Events

Here’s the event payload structure.


```nolang
{
    detail : {
        value: <<new value of the property>>,
        property: <<property name>>,
        recordId: <<promotionId>>
    }
}
```

## onstatuschange

This event is triggered when the lifecycle state of the TPM account plan component changes. Status changes are triggered by lifecycle operations on the account plan record.


```nolang
{
    detail : {
        value: 'VALID',
        property: 'status',
        recordId: 'a2WTC0000000F772AE'
    }
}
```

The possible values are:

-   `LOADING`: The account plan is being loaded.
-   `VALID`: The account plan is loaded and can be interacted with.
-   `SAVING`: The account plan is being saved to the database.
-   `ERROR`: An irrecoverable error has occurred.

## oncalculationstatuschange

This event is triggered when the account plan grids are calculated or recalculated.


```nolang
{
    detail : {
        value: 'LOADING',
        property: 'calculationStatus',
        recordId: 'a2WTC0000000F772AE'
    }
}
```

The possible values are:

-   `LOADING`: The calculations are being processed, or the engine is loading.
-   `VALID`: The calculations are completed, and values can be requested.
-   `ERROR`: An irrecoverable error has occurred.
-   `DISABLED`: The calculations engine is disabled for the account plan.

## oncategoryfilterchange

This event is triggered when the account plan’s selected product category filter changes. The event contains the selected category product ID.


```nolang
{
    detail : {
        value: '01pXXXXXXXXXXXXXXX000',
        property: 'categoryFilter',
        recordId: 'a2WTC0000000F772AE'
    }
}
```

## onkpisubsetsfilterchange

This event is triggered when the account plan subset filter changes. The event contains the selected category product ID.


```nolang
{
    detail : {
        value: 'BaselineManagement',
        property: 'kpiSubsetFilter',
        recordId: 'a2WTC0000000F772AE'
    }
}
```

## Example Implementation

Here’s an example of how to use the `tpm-account-plan` component.


```nolang
<!-- YourComponent.html -->
<template>
   <cgcloud-tpm-account-plan
      account-plan-id={recordId} <!-- Id of the account plan record -->
      <!-- Events -->
      oncategoryfilterchange={onCategoryFilterChange}
      oncalculationstatuschange={onCalculationStatusChange}
   </cgcloud-tpm-account-plan>
   
   <!-- Your Component code -->
</template>

```


```nolang
<!-- YourComponent.js-meta.xml -->
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>55.0</apiVersion>
    <isExposed>true</isExposed>
    <targets>
        <target>lightning__RecordPage</target>
    </targets>
    <targetConfigs>
        <targetConfig targets="lightning__RecordPage">
            <objects>
                <object>cgcloud__Promotion__c</object>
            </objects>
        </targetConfig>
    </targetConfigs>
    <runtimeNamespace>cgcloud</runtimeNamespace>
</LightningComponentBundle>
```


```nolang
import {
    LightningElement,
    api
} from 'lwc';

// Import the TPMManualInput class to create new instances
import {
    TPMManualInput
} from 'c/tpmGenericUtils';

export default class SampleAccountPlanTester extends LightningElement {
    @api recordId; // Record Id provided by the LWC framework

    currentCategoryId = '';
    currentCalculationStatus = 'LOADING';

    onCategoryFilterChange(event) {
        // Store currently selected category
        this.currentCategoryId = event.detail.value;
    }

    onCalculationStatusChange(event) {
        // Store current status of calculation engine
        this.currentCalculationStatus = event.detail.value;
    }

    // In this method, we will be adding a new manual input to the grid.
    // This can, for instance, be executed in the click of a button or after
    // some user interaction
    async addNewManualInputs() {
        const tpmAccountPlan = this.template.querySelector('cgcloud-tpm-account-plan');

        // Extract the current manual inputs
        const currentManualInputs = tpmAccountPlan.getProperty('manualInputs');

        // You can read information from the current Manual Inputs:
        currentManualInputs.forEach((mi) => {
            console.log(mi.getKPICode()); // 'ALMD'
            console.log(mi.getPeriodDateFrom()); // Date
            console.log(mi.getPeriodDateThru()); // Date
            console.log(mi.ProductId()); // '01qXXXXXXXXXXXXXXX'
            console.log(mi.getValue()); // 133
            console.log(mi.isObsolete()); // false
        });

        // Example: KPI Code to set the manual input to
        const kpiCode = 'ABCD';

        // Example: Product Id to set the manual input to. If null,
        // the manual input will be applied to the "Total" for the KPI
        // productId can be any level on the product hierarchy that is part of 
        // the calculation (SubCategory, Brand, etc...)
        const productId = '01tXXXXXXXXXXXXXXX';

        // Methods used to extract data from Grid require the Grid to be in valid
        // status. If trying to extract data from grid when not in the correct status
        // an exception will be thrown
        if (this.currentCalculationStatus !== 'VALID') {
            throw new Error('Grid not in VALID status');
        }

        // Extract the periods information from the grid
        const periods = await tpmAccountPlan.getPeriods();

        // We find the period where we want to set the manual input.
        // You can find periods by name or use the periods "dateFrom, "dateThru" and "periodtype"
        // attributes to search for an specific period.
        // In this example, we will set the manual input on the "Total" period
        // that uses an specific label
        const manualInputPeriod = periods.find((p) => p.periodtype === 'Total');

        // Create the new instance
        const newManualInput = new TPMManualInput({
            kpiCode: kpiCode,
            period: manualInputPeriod,
            productId: productId,
            value: 123 // Value to set
        });

        // Create a new array with our new manual input appended
        const newManualInputArray = [currentManualInputs, newManualInput];

        // Set the manual inputs
        // If the array length is greater than the limit of 
        // manual inputs, the "set" operation will throw an error
        tpmAccountPlan.setManualInputs(newManualInputArray);

        // After setting the new manual inputs, the Grid will be automatically
        // reloaded and re-rendered with the new values in place.

        // At this point, manual inputs are still not saved to SFDC database.
        // the user must save & calculate the account plan
    }
}
```

-   **[TPM Account Plan Component Methods](#tpm-account-plan-component-methods)**  


## TPM Account Plan Component Methods

Here are the methods supported by the `tpm-account-plan` LWC.

-   **[exportKPIs](#exportkpis)**  


    This method returns a promise resolving to the values of the KPIs for the selected KPI subsets or names, levels, and period types.

-   **[getProperty](#getproperty)**  


    Imperatively retrieve the account plan state properties.

-   **[getLevelNames](#getlevelnames)**  


    This method returns a promise resolving to the list of levels that are currently loaded in the calculation engine. If the calculation status isn’t valid, the method returns an error.

-   **[getKPISubsets](#getkpisubsets)**  


    This method returns a promise resolving to the list of KPI subsets that are currently loaded in the calculation engine. If the calculation status isn’t valid, the method returns an error.

-   **[getKPIs](#getkpis)**  


    This method returns a promise resolving to the list of KPIs that are currently loaded in the calculation engine. If the calculation status isn’t valid, the method returns an error.

-   **[getPeriods](#getperiods)**  


    This method returns a promise resolving to the list of periods that are currently loaded in the calculation engine. If the calculation status isn’t valid, the method returns an error.

-   **[getPeriodTypes](#getperiodtypes)**  


    This method returns a promise resolving to the list of period types that are currently loaded in the calculation engine. If the calculation status isn’t valid, the method returns an error.

-   **[setManualInputs](#setmanualinputs)**  


    This method sets an array of manual inputs in the account plan service component.


### exportKPIs

This method returns a promise resolving to the values of the KPIs for the selected KPI subsets or names, levels, and period types. The method returns data only. It doesn’t create or download a file. Use the returned data to build your own export.

#### API Version

58.0

#### Signature

`exportKPIs(options)`

#### Properties

|Name|Type|Description|Required or Optional|
|----|----|-----------|--------------------|
|`options.subsets`|List\<String>|List of loaded KPI subsets to retrieve data from. <br/>You can get a list of loaded subsets using the `getKPISubsets()` method.<br/>Provide either the KPI subsets or the KPI names.|Optional|
|`options.kpis`|List\<String>|List of KPI names to retrieve data from.<br/>You can get a list of loaded KPI names using the `getKPIs()` method.<br/>Provide either the KPI subsets or the KPI names.|Optional|
|`options.levels`|List\<String>|List of loaded levels to retrieve data from. <br/>You can get a list of loaded levels using the `getLevelNames()` method.|Optional|
|`options.periods`|List\<String>|List of loaded period types to retrieve data. <br/>You can get a list of loaded period types using the `getPeriodTypes()` method.|Optional|
|`options.format`|String|Format in which the response is returned. <br/>Possible formats are:<br/><ul><li>JSON: The response is an array of JavaScript objects.</li><li>Serialized: The response is a JSON string of JavaScript objects.</li><li>CSV: The response is a CSV string.</li></ul><br/>The default format is JSON.|Optional|
|`options.rounding`|String|Rounding mode to apply to the KPI values that the export returns. Supported values are `ui` and `none`. If you omit this option or provide an unsupported value, the value is `ui`. See [Rounding Behavior](#rounding-behavior).<br/>This option is available in API version 68.0 and later.|Optional|

The returned data is a list of rows (JavaScript objects or CSV rows). Each row represents the value of the KPI for the determined level. Each row contains values for all the periods specified in the request.

#### Rounding Behavior

The `rounding` option controls the rounding of the KPI values at export time. It doesn’t change the values displayed in the P&L or how the KPIs are calculated.

-   `ui` (default): Uses the existing UI rounding behavior. When a display precision or measure precision applies, the exported values use that precision. If neither a display precision nor an enabled measure precision is available, values are rounded to at most six decimal places.
-   `none`: Skips export-time UI rounding. Values are still rounded to at most six decimal places. Any measure precision that was applied during calculation remains in the value. The `none` option doesn’t reverse rounding that happened earlier, and it doesn’t return values with unrestricted precision.

Rounding changes numeric values only. It doesn’t change which rows or columns are returned, the identifiers, or the structure of the response. The method returns the data. You map identifiers, build the file, choose labels and formatting, and implement the download action.

The six-decimal limit aligns export precision with the default precision used when calculation results are generated for writeback. Exported values can differ from values persisted through the Integration API when calculation snapshots or upstream rounding differ.

The standard CSV downloads for promotions, account plans, and CBPs use the same six-decimal fallback when neither a display precision nor a measure precision is available. For example, a default download can now return `2.666667` instead of `2.6666666666666665`, even if you don’t use the `rounding` option. This change is intentional. The standard downloads don’t call `exportKPIs`.

This table shows how the modes handle a calculated value of `2.6666666666666665`.

|Configuration|Exported Value|
|-------------|--------------|
|Display precision 2, `rounding: "ui"`|`2.67`|
|Same calculation, `rounding: "none"`|`2.666667`|
|Measure precision 3 applied during calculation, `rounding: "none"`|`2.667`|

Values aren’t padded with trailing zeros. Percentage values keep the units from the calculation engine. Export rounding doesn’t multiply values by 100 or add a percent sign.


#### Example Implementation


```nolang
const api = this.template.querySelector('cgcloud-tpm-account-plan');

// Export options, the possible values can be extracted using
// the other described methods
const exportOptions = {
    subsets: ["Planning"], // Subsets to request data
    periods: [
        "Total",
        "Week"
    ],
    levels: [
        "Total",
        "Category",
        "Product"
    ],
    format: "json"
};

// Correct Scenario
api.getProperty('calculationStatus'); // 'VALID'

api.exportKPIs(exportOptions)
    .then((data) => {
        // Example response as CSV
        //
        // kpiName,Category,Product,AP_LBL_TOTAL,03/2022,04/2022
        // SampleKPI1,,,246,123,123
        // SampleKPI1,01tTC0000000001AAA,,246,123,123
        // SampleKPI1,01tTC0000000001AAA,01tTC0000000002AAA,246,123,123
        // SampleKPI2,,,1974,987,987
        // SampleKPI2,01tTC0000000001AAA,,1974,987,987
        // SampleKPI2,01tTC0000000001AAA,01tTC0000000002AAA,1974,987,987

        // Example response as JSON
        //
        // [{
        //    kpiName: "SampleKPI1",
        //    Category: null,
        //    Product: null,
        //    AP_LBL_TOTAL: 246,
        //    "03/2022": 123,
        //    "04/2022": 123     
        // }, {
        //    kpiName: "SampleKPI1",
        //    Category: "01tTC0000000001AAA",
        //    Product: null,
        //    AP_LBL_TOTAL: 246,
        //    "03/2022": 123,
        //    "04/2022": 123
        // },{
        //    kpiName: "SampleKPI1",
        //    Category: "01tTC0000000001AAA",
        //    Product: "01tTC0000000002AAA",
        //    AP_LBL_TOTAL: 246,
        //    "03/2022": 123,
        //    "04/2022": 123
        // },{
        //    kpiName: "SampleKPI2",
        //    Category: null,
        //    Product: null,
        //    AP_LBL_TOTAL: 1974,
        //    "03/2022": 987,
        //    "04/2022": 987
        // },{
        //    kpiName: "SampleKPI2",
        //    Category: "01tTC0000000001AAA",
        //    Product: null,
        //    AP_LBL_TOTAL: 1974,
        //    "03/2022": 987,
        //    "04/2022": 987
        // },{
        //    kpiName: "SampleKPI2",
        //    Category: "01tTC0000000001AAA",
        //    Product: "01tTC0000000002AAA",
        //    AP_LBL_TOTAL: 1974,
        //    "03/2022": 987,
        //    "04/2022": 987
        // }]


        // We can access the properties on the result:
        const firstRecord = data[0];

        console.log(firstRecord["kpiName"]); // "SampleKPI1"
        // Since we request the total period, 
        // we can read the total period value
        console.log(firstRecord["AP_LBL_TOTAL"]); // 246
        // We can also read specific periods information
        console.log(firstRecord["03/2022"]); // 123
        // We can also know which level the row references 
        console.log(firstRecord["Category"]); // null
        console.log(firstRecord["Product"]); // null
        // Since Category is null, it means this data row 
        // represents the total value for KPI "SampleKPI1" 

        // For last record
        const lastRecord = data[data.length - 1];

        console.log(lastRecord["kpiName"]); // "SampleKPI2"
        // Since we request the total period, 
        // we can read the total period value
        console.log(lastRecord["AP_LBL_TOTAL"]); // 1974
        // We can also read specific periods information
        console.log(lastRecord["03/2022"]); // 987
        // We can also know which level the row references 
        console.log(lastRecord["Category"]); // "01tTC0000000001AAA"
        console.log(lastRecord["Product"]); // "01tTC0000000002AAA"
        // Since Product is not null, it means this data row 
        // represents the value for KPI "SampleKPI2" for that
        // specific product
    });

// Error Scenario
api.getProperty('calculationStatus'); // 'LOADING'

api.exportKPIs(exportOptions)
    .catch((error) => {
        console.log(error.message); // CalculationStatus is not "VALID". Current Status "LOADING"
    });
```

#### Example: Control Rounding

Each call is independent. A call that omits `rounding` uses `ui`, so you don’t have to reset any component state.


```nolang
const api = this.template.querySelector('cgcloud-tpm-account-plan');

const selection = {
    subsets: ["Planning"],
    periods: ["Total", "Week"],
    levels: ["Total", "Category", "Product"],
    format: "json"
};

// Omitted rounding uses the default "ui" behavior.
const defaultData = await api.exportKPIs(selection);

// Explicitly request the same UI rounding behavior.
const uiData = await api.exportKPIs({
    ...selection,
    rounding: "ui"
});

// Skip export-time UI rounding, while retaining the six-decimal limit.
const unroundedForExport = await api.exportKPIs({
    ...selection,
    rounding: "none"
});

// Your code creates and downloads the file.
await buildCustomerExport(unroundedForExport);
```

### getProperty

Imperatively retrieve the account plan state properties.

#### API Version

59.0

#### Signature

`getProperty(propName)`

The available properties to retrieve are:

-   `status`
-   `calculationStatus`
-   `manualInputs`
-   `kpiSubsetFilter`
-   `categoryFilter`

### getLevelNames

This method returns a promise resolving to the list of levels that are currently loaded in the calculation engine. If the calculation status isn’t valid, the method returns an error.

#### API Version

59.0

#### Signature

`getLevelNames()`

#### Example Implementation


```nolang
const api = this.template.querySelector('cgcloud-tpm-account-plan');

// Correct Scenario
api.getProperty('calculationStatus'); // 'VALID'

api.getLevelNames()
    .then((levels) => {
        console.log(levels); // [ "Brand", "Product"]
    });

// Error Scenario
api.getProperty('calculationStatus'); // 'LOADING'

api.getLevelNames()
    .catch((error) => {
        console.log(error.message); // CalculationStatus is not "VALID". Current Status "LOADING"
    });
```

### getKPISubsets

This method returns a promise resolving to the list of KPI subsets that are currently loaded in the calculation engine. If the calculation status isn’t valid, the method returns an error.

#### API Version

59.0

#### Signature

`getKPISubsets()`

#### Example Implementation


```nolang
const api = this.template.querySelector('cgcloud-tpm-account-plan');

// Correct Scenario
api.getProperty('calculationStatus'); // 'VALID'

api.getKPISubsets()
    .then((subsets) => {
        console.log(subsets); // ["Planning", ...
    });

// Error Scenario
api.getProperty('calculationStatus'); // 'LOADING'

api.getKPISubsets()
    .catch((error) => {
        console.log(error.message); // CalculationStatus is not "VALID". Current Status "LOADING"
    });
```

### getKPIs

This method returns a promise resolving to the list of KPIs that are currently loaded in the calculation engine. If the calculation status isn’t valid, the method returns an error.

#### API Version

59.0

#### Signature

`getKPIs()`

#### Example Implementation


```nolang
const api = this.template.querySelector('cgcloud-tpm-account-plan');

// Correct Scenario
api.getProperty('calculationStatus'); // 'VALID'

api.getKPIs()
    .then((kpis) => {
        // 0 
        console.log(kpis[0].id); // "0"
        console.log(kpis[0].name); // "BasePrice"
        console.log(kpis[0].kpitype); // "account"
        console.log(kpis[0].skipped); // ["Tactic"]
        console.log(kpis[0].type); // "read"
        console.log(kpis[0].valuetype); // "Price"
    });

// Error Scenario
api.getProperty('calculationStatus'); // 'LOADING'

api.getKPIs()
    .catch((error) => {
        console.log(error.message); // CalculationStatus is not "VALID". Current Status "LOADING"
    });
```

### getPeriods

This method returns a promise resolving to the list of periods that are currently loaded in the calculation engine. If the calculation status isn’t valid, the method returns an error.

#### API Version

59.0

#### Signature

`getPeriods()`

#### Example Implementation


```nolang
const api = this.template.querySelector('cgcloud-tpm-account-plan');

// Correct Scenario
api.getProperty('calculationStatus'); // 'VALID'

api.getPeriods()
    .then((periods) => {
        // 0 
        console.log(periods[0].id); // "0"
        console.log(periods[0].name); // "AP_LBL_TOTAL" (label of the period)
        console.log(periods[0].periodtype); // "Total"
        console.log(periods[0].dateFrom); // null
        console.log(periods[0].dateThru); // null
        // 1 
        console.log(periods[1].id); // 1
        console.log(periods[1].name); // "36/2022" // label in case of label is specified alternativly it returns the ....
        console.log(periods[1].periodtype); // "Week"
        console.log(periods[1].dateFrom); // 1661731200000 timestamp
        console.log(periods[1].dateThru); // 1662249600000 timestamp
    });

// Error Scenario
api.getProperty('calculationStatus'); // 'LOADING'

api.getPeriods()
    .catch((error) => {
        console.log(error.message); // CalculationStatus is not "VALID". Current Status "LOADING"
    });
```

### getPeriodTypes

This method returns a promise resolving to the list of period types that are currently loaded in the calculation engine. If the calculation status isn’t valid, the method returns an error.

#### API Version

59.0

#### Signature

`getPeriodTypes()`

#### Example Implementation


```nolang
const api = this.template.querySelector('cgcloud-tpm-account-plan');

// Correct Scenario
api.getProperty('calculationStatus'); // 'VALID'

api.getPeriodTypes()
    .then((periodTypes) => {
        console.log(periodTypes); // ["Total", "Week"]
    });

// Error Scenario
api.getProperty('calculationStatus'); // 'LOADING'

api.getPeriodTypes()
    .catch((error) => {
        console.log(error.message); // CalculationStatus is not "VALID". Current Status "LOADING"
    });
```

### setManualInputs

This method sets an array of manual inputs in the account plan service component.

Manual grid edits are an array of `TPMManualInput` instances. You can add new entries or remove entries from the existing array of elements.

#### API Version

60.0

#### Signature

`setManualInputs(manualInputs)`

#### Example Implementation


```nolang
// Import the TPMManualInput class to create new instances
import {
    TPMManualInput
} from 'cgcloud/tpmGenericUtils';


// In this method, we will be adding a new manual input to the grid.
// This can, for instance, be executed in the click of a button or after
// some user interaction
async addNewManualInputs() {
    const tpmAccountPlan = this.template.querySelector('cgcloud-tpm-account-plan');

    // Extract the current manual inputs
    const currentManualInputs = tpmAccountPlan.getProperty('manualInputs');

    // You can read information from the current Manual Inputs:
    currentManualInputs.forEach((mi) => {
        console.log(mi.getKPICode()); // 'ALMN'
        console.log(mi.getPeriodDateFrom()); // Date
        console.log(mi.getPeriodDateThru()); // Date
        console.log(mi.ProductId()); // '03sXXXXXXXXXXXXXXX'
        console.log(mi.getValue()); // 133
    });

    // Example: KPI code to set the manual input to
    const kpiCode = 'ABCD';

    // Example: Product Id to set the manual input to. If null,
    // the manual input will be applied to the "Total" for the KPI
    // productId can be any level on the product hierarchy that is part of 
    // the calculation (SubCategory, Brand, etc)
    const productId = '01tXXXXXXXXXXXXXXX';

    // Methods used to extract data from Grid require the Grid to be in valid
    // status. If trying to extract data from grid when not in the correct status
    // an exception will be thrown
    if (tpmAccountPlan.getProperty('calculationStatus') !== 'VALID') {
        throw new Error('Grid not in VALID status');
    }

    // Extract the periods information from the grid
    const periods = await tpmAccountPlan.getPeriods();

    // We find the period where we want to set the manual input.
    // You can find periods by name or use the periods "dateFrom, "dateThru" and "periodtype"
    // attributes to search for an specific period.
    // In this example, we will set the manual input on the "Total" period
    // that uses an specific label
    const manualInputPeriod = periods.find((p) => p.periodtype === 'Total');

    // Create the new instance
    const newManualInput = new TPMManualInput({
        kpiCode: kpiCode,
        period: manualInputPeriod,
        productId: productId,
        value: 123 // Value to set
    });

    // Create a new array with our new manual input appended
    const newManualInputArray = [currentManualInputs, newManualInput];

    // Set the manual inputs
    tpmAccountPlan.setManualInputs(newManualInputArray);

    // After setting the new manual inputs, the grids will be automatically
    // reloaded and re-rendered with the new values in place.

    // At this point, manual inputs are still not saved to SFDC database.
    // the user must save the account plan
}
```

