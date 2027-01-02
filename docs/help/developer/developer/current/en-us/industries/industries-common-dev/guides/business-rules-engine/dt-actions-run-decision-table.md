---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4dd922d6969be97078842f7d4088acd514f19c3820b45d42bdb75d3514e0fe6b
title: Decision Table Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/dt-actions-run-decision-table.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/dt-actions-run-decision-table.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 803ea9ee6fdafe4610b855f1f1020ad7c37e74755bca607d9e71b8575cdfad1a
products:
  - Industry Solutions
---

# Decision Table Actions

Invoke a decision table.

Decision tables provide outcomes based on your business rules. For more information about invoking decision tables, see [Invoke a Decision Table](https://help.salesforce.com/articleView?id=concept_decision_table_run.htm) in Salesforce Help.

This object is available in API version 51.0 and later.

## Supported REST HTTP Methods

**Formats:** JSON

**HTTP Methods:** GET, POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

The specific URI endpoint and the structure of the JSON payload depend on whether a dataset link is configured for your decision table. To check if a dataset link is enabled for your decision table, you can query the DecisionTableDataLink table. If an entry for your decision table exists in this table, a dataset link is active. For more information about dataset links, see [DecisionTableDatasetLink](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/tooling_api_objects_decisiontabledatasetlink.htm).

## Decision Table Without Dataset Link

If your `decisionTableId` isn't found in the `DecisionTableDatasetLink` table, you must append `_Default` to your decision table's API name to construct the endpoint URI.

**URI:** `/services/data/vXX.X/actions/custom/decisionTableAction/dtapi_Default`

Where `XX.X` is the latest API version.

## Decision Table With Dataset Link

If your decisionTableId is present in the DecisionTableDatasetLink table, the endpoint URI uses the API name of the dataset link.

**URI:** `/services/data/vXX.X/actions/custom/decisionTableAction/dslapiname`

Where `XX.X` is the latest API version.

## Inputs

You can choose to invoke a decision table with or without dataset link.

To execute a default Decision Table without dataset link, specify the input fields that were defined at the time of the Decision Table creation in the flow. The input fields are optional. However, you must specify at least one field as the input parameter. Use the GET method to retrieve input parameters of a Decision Table definition.

**note:** For example, to decide discount percentage for products, you can pass the input parameters, including Brand\_\_c, Highest_Price_Point_c, and Lowest_Price_Point_c.

To execute a Decision Table with dataset link, specify the list that contains the source object and its corresponding field to be used in the dataset link that is associated with the decision table.

| Input         | Type    | Description                                                                                          |
| ------------- | ------- | ---------------------------------------------------------------------------------------------------- |
| `sObjectType` | sObject | The name of the dataset link’s object whose records, the decision table must provide an outcome for. |

## Outputs

| Output          | Type    | Description                                                                                                                                                                                                                                                                           |
| --------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `outcomeList`   | sObject | Outcome list that stores two or more outcomes provided by the decision table.<br>Note: A decision table that is invoked by the Decision Table custom invocable action can provide up to 50 outcomes.                                                                                  |
| `outcomeType`   | string  | Indicates the type of outcome provided by the decision table after the request is successful. Valid values are:<ul><li>`Multiple Match—Outcome returns multiple matches.`</li><li>`No Match`—Outcome returns no match.</li><li>`Single Match`—Outcome returns single match.</li></ul> |
| `singleOutcome` | sObject | Stores the outcome in case a single outcome is provided by the decision table. In case multiple outcomes are provided, it stores one of the outcomes.                                                                                                                                 |

## Usage

**JSON Sample Request without dataset link**

When you invoke a decisionTableAction without a dataset link, the request contains an array of input objects.



```nolang

{
   "inputs" : [
      {
        "Product__c": "Cloud Kicks",
        "Price__c": 1000
      }
   ]
}
```

**JSON Sample Request with dataset Link**

When you invoke a decisionTableAction with a dataset link, the input objects in the request are nested within another object, which is typically the name of the transaction object.



```nolang

{
   "inputs" : [
      {
         "Transaction__c" : {
            "Product__c": "Cloud Kicks",
            "Price__c": 1000
         }
      }
   ]
}
```

**JSON Sample Request with dataset Link containing multiple source objects**



```nolang

{
   "inputs" : [
      {
         "Transaction__c" : {
            "Product__c": "Cloud Kicks",
            "Price__c": 1000
         }
      }
      {
         "Catalog__c" : {
            "name": "Highest_Price_Point_c",
            "value": "500",
         }
      }
   ]
}
```

**JSON Sample Response**



```nolang

[{
   “outcomeType” : “SINGLE MATCH”,
   “singleOutcome”: { “Points”: 100 },
   "outcomeList" : [
      {
         “Points”: 100
      }
   ]
}]

```
