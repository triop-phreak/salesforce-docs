---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2d1e2d8565b5bd3a86d7dd45556b09082190d1ae59eb143a2ab0b6196d47422
title: RTRReportResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/apex/rtrreportresult/apex-class-cgcloud-rtrreportresult.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/apex-class-cgcloud-rtrreportresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9743c39452459e53b01b8104400a6e568168ccd38fa408f7bc64bb3c4b3753f7
products:
  - Consumer Goods
---

# RTRReportResult Class

Use this class to execute the Trade Promotion Management Real Time Reporting (RTR) report and access the report data.

## Namespace

[CGCloud](https://developer.salesforce.com/docs/industries/retail-api/apex-namespace-cgcloud.md)

## Example

Here’s an example of how to use Apex to run the Trade Promotion Management Real Time Reporting reports.


```apex

cgcloud.RTRReportResult reportResult = cgcloud.RTRReportResult.execute(
    'Promotion Report',  // Report Name
    '0001',  // Sales Org
    new Map<String, Object> { // Report filters
        'periodmonth' => new Map<String, Object> {
            'start' => 0,
            'total' => 12,
            'year' => 2022
        },
        'accountsfids' => new List<String> {'001SL0000004dfgYAA'},
        'productsfids' => new List<String> {'01tSL00000018oNYAQ'},
        'promo_templatesfid' => new List<String> {'a2USL0000000js12AA', 'a2USL0000000jrz2AA'},
        'promo_phase' => new List<String> {
            'Planning',
            'Modeling',
            'Committed',
            'ForApproval'
        },
        'productlevel'=> 'product'
    }
);
```

This returns an instance of a `RTRReportResult` object after running the report. Use the methods provided by the `RTRReportResult` class to access the report data.

Filters can be specified for the report execution. The report filters specified match the filters defined in the RTR Report Metadata configuration (RTR Report Configuration SObject record). Depending on the filter type, the expected filter must have a specific structure or type.

**singleselect**

Here's an example of how the report's filter metadata looks:


```apex
{
    "type": "singleselect",
    "name": "kpigroup",
    "label": "KPI Set",
    "source": "KPIGroup"
}
```

Here's an example of how the filter using Apex looks:


```apex
...
    'kpigroup' => 'Plan',
...
```

**multiselect**

Here's an example of how the report's filter metadata looks:


```apex
{
    "type": "multiselect",
    "name": "promo_phase",
    "label": "Promotion Phase",
    "source": "PromotionPhase",
    "defaultValue": [
        "Planning"
    ]
}
```

Here's an example of how the filter using Apex looks:


```apex
...
    'promo_phase' => new List<String> {
        'Planning',
        'Modeling',
        'Committed',
        'ForApproval'
    },
...
```

**periodmonth**

Here's an example of how the report's filter metadata looks:


```apex
{
    "label": "Period",
    "type": "periodmonth",
    "name": "periodmonth"
}
```

Here's an example of how the filter using Apex looks:

**note:** The filter must be represented by an object with the `year`, `start`, and `total` properties.


```apex
...
    'periodmonth' => new Map<String, Object> {
        'start' => 0, // The starting month. A value between 0 (January) and 11 (December)
        'total' => 12, // How many month data to retrieve. A value between 1 and 18
        'year' => 2022 // The starting year
    },
...
```

**periodweek**

Here's an example of how the report's filter metadata looks:


```apex
{
    "label": "Period",
    "type": "periodweek",
    "name": "periodweek"
}
```

Here's an example of how the filter using Apex looks:

**note:** The filter must be represented by an object with the `year`, `start`, and `total` properties.


```apex
...
    'periodweek' => new Map<String, Object> {
        'start' => 0, // The starting Week. A value between 0 (First week of the year) to 70 
        'total' => 12, // How many weeks data to retrieve. A value between 1 and 100
        'year' => 2022 // The starting year
    },
...
```

**hidden**

Here's an example of how the report's filter metadata looks:


```apex
{
     "label": "Not Seen",
     "type": "promo_s_textfield",
     "name": "hidden",
     "defaultValue" : "<<FIRST_VALUE>>",
     "source" : [{
        "label" : "example",
        "value" : "value1"
     }]
}
```

Here's an example of how the filter using Apex looks:

**note:** The filter must be represented with a string.


```apex
...
    'promo_s_textfield' => 'value1',
...
```

**fixed**

Here's an example of how the report's filter metadata looks:


```apex
{
     "label": "Fixed Filter",
     "type": "promo_s_textfield2",
     "name": "fixed",
     "defaultValue" : "<<FIRST_VALUE>>",
     "source" : [{
        "label" : "example",
        "value" : "value1"
     }]
}
```

Here's an example of how the filter using Apex looks:

**note:** The filter must be represented with a string.


```apex
...
    'promo_s_textfield2' => 'value1',
...
```

**subaccount**

Here's an example of how the report's filter metadata looks:


```apex
{
    "type": "subaccount",
    "name": "subaccountsfids",
    "label": "Sub Accounts",
    "accountfilter": "accountsfids",
    "source": "SubAccounts"
}
```

Here's an example of how the filter using Apex looks:

**note:** The filter must be represented with a List of strings.


```apex
...
    'subaccountsfids' => new List<String> { '001SL0000004dfgYAA' },
...
```

-   **[RTRReportResult Methods](#rtrreportresult-methods)**  


## RTRReportResult Methods

The following are methods for `RTRReportResult`.

-   **[execute(String name, String salesOrg, Map\<String, Object\> filters)](#executestring-name-string-salesorg-mapstring-object-filters)**  


    Execute a RTR Report and retrieve all the Report data.

-   **[getComponent(String name)](#getcomponentstring-name)**  


    Retrieve an instance of the Reporting UI component.


### execute(String name, String salesOrg, Map\<String, Object> filters)

Execute a RTR Report and retrieve all the Report data.

#### Signature

`static RTRReportResult execute(String name, String salesOrg, Map<String, Object> filters)`

#### Parameters

-   **_name_**: Type:String. The name of the RTR report configuration to execute.
-   **_salesOrg_**: Type:String. The Salesforce org name to execute the report on.
-   **_filters_**: Type:String. Report filters as defined in the RTR report metadata.

    The filters attribute must align with the expected filters as defined in the RTR reporting configuration.


#### Return Value

Type:[RTRReportResult](#rtrreportresult-class)

### getComponent(String name)

Retrieve an instance of the Reporting UI component.

#### Signature

`static RTRReportResult execute(String name, String salesOrg, Map<String, Object> filters)`

#### Parameters

-   **_name_**: Type:String. The name of the reporting component as defined in the report metadata `uimapping`.

#### Return Value

Type:[ReportComponent](https://developer.salesforce.com/docs/industries/retail-api/reportcomponent/apex-class-cgcloud-rtrreportresult-reportcomponent.md#reportcomponent-class)

-   For the Flatlist component, specify the response to `RTRReportResult.FlatList`
-   For the Scorecard component, specify the response to `RTRReportResult.ScoreCard`

