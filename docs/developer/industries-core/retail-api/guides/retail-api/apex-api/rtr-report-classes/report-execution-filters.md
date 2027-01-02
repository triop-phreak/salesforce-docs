---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d20ee75670896af24e2d7c0d54dcccc40aebeb3d45a774fbdc2f72306245abe
title: Report Execution Filter Types and Limits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/rtr-report-classes/report-execution-filters.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/report-execution-filters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96196422e3dc0aaa9c6fdf7dbc52b9ee431cfdf467d31f6ef1da7473cfda10b6
products:
  - Consumer Goods
---

# Report Execution Filter Types and Limits

Here are the different types of filters you can specify to execute a report.

The specified report filters must match the filters defined in the RTR report metadata configuration (RTR Report Configuration sObject).

## singleselect

Here’s the metadata filter.


```nolang
{
    "type": "singleselect",
    "name": "kpigroup",
    "label": "KPI Set",
    "source": "KPIGroup"
}
```

Here’s the corresponding Apex filter.


```nolang
...
    'kpigroup' => 'Plan',
...
```

## multiselect

Here’s the metadata filter.


```nolang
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

Here’s the corresponding Apex filter.


```nolang
...
    'promo_phase' => new List<String> {
        'Planning',
        'Modeling',
        'Committed',
        'ForApproval'
    },
...
```

## periodmonth

Here’s the metadata filter.


```nolang
{
    "label": "Period",
    "type": "periodmonth",
    "name": "periodmonth"
}
```

Here’s the corresponding Apex filter.


```nolang
...
    'periodmonth' => new Map<String, Object> {
        'start' => 0, // The starting month. A value between 0 (January) and 11 (December)
        'total' => 12, // How many month data to retrieve. A value between 1 and 18
        'year' => 2022 // The starting year
    },
...
```

## periodweek

Here’s the metadata filter.


```nolang
{
    "label": "Period",
    "type": "periodweek",
    "name": "periodweek"
}
```

Here’s the corresponding Apex filter.


```nolang
...
    'periodweek' => new Map<String, Object> {
        'start' => 0, // The starting Week. A value between 0 (First week of the year) to 70 
        'total' => 12, // How many weeks data to retrieve. A value between 1 and 100
        'year' => 2022 // The starting year
    },
...
```

## hidden

Here’s the metadata filter.


```nolang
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

Here’s the corresponding Apex filter.


```nolang
...
    'promo_s_textfield' => 'value1',
...
```

## fixed

Here’s the metadata filter.


```nolang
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

Here’s the corresponding Apex filter.


```nolang
...
    'promo_s_textfield2' => 'value1',
...
```

## subaccount

Here’s the metadata filter.


```nolang
{
    "type": "subaccount",
    "name": "subaccountsfids",
    "label": "Sub Accounts",
    "accountfilter": "accountsfids",
    "source": "SubAccounts"
}
```

Here’s the corresponding Apex filter.


```nolang
...
    'subaccountsfids' => new List<String> { '001SL0000004dfgYAA' },
...
```

## Filter Limits

|Filter Name|Limit|
|-----------|-----|
|`accountsfids`|50|
|`subaccountsfids`|50|
|`productsfids`|50|

