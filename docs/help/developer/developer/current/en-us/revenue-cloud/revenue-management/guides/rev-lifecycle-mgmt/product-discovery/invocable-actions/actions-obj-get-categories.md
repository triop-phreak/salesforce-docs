---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06c523c2e410187b9deb4a2bc6a96d5c823a706730fabbdf9a098239fe19cf69
title: Get Categories Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/invocable-actions/actions-obj-get-categories.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-get-categories.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef5fec2332b9fa99f2593ef67faf2a56e60dea3e245fc067a4379b6a335f7ed8
products:
  - Revenue Cloud
---

# Get Categories Action

Get the list of categories associated with a catalog record.

This action is available in API version 64.0 and later.

You can invoke this action via Apex and Flows only.

## Special Access Rules

The Get Categories action is available in Enterprise, Unlimited, and Developer Editions where Product Discovery is enabled.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`additionalContextData`|Apex-defined|Collection of Apex [`runtime_industries_cpq.AdditionalContextData`](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/apex_class_runtime_industries_cpq_AdditionalContextData.htm) records that contain additional context data for nodes of the custom context definition, if applicable. You can add details for up to 10 nodes.|
|`catalogId`|string|Required. ID of the catalog record.|
|`categoryNestLevel`|integer|Level of nesting within the category hierarchy to include in the request.|
|`contextDefinitionName`|string|Name of the custom context definition that’s used to create context data for categories. If null, the default context definition is used.|
|`correlationId`|string|Unique identifier attached to requests and messages, allowing reference to a specific transaction or event chain.|
|`contextMappingName`|string|Name of the context mapping. By default, the default context mapping associated with the context definition is used.|
|`enableQualificationProcedure`|boolean|Indicates whether qualification rules are applied to categories ( `true` ) or not ( `false` ).|
|`filterInputRepresentation`|Apex-defined|Collection of Apex [`runtime_industries_cpq.FilterInputRepresentation`](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/apex_class_runtime_industries_cpq_FilterInputRepresentation.htm) records that contain the filter criteria applied to the category records.|
|`parentCategoryId`|string|ID of the parent category record.|
|`qualificationProcedureName`|string|Name of the custom qualification procedure that’s executed to determine the category list. If null, the default qualification procedure is executed.|
|`userContextInputRepresentation`|Apex-defined|An Apex UserContextInputRepresentation record that contains user details, such as account ID, geographical location, language preferences, and more.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`apiStatusOutputRepresentation`|Apex-defined|An Apex [`runtime_industries_cpq.ApiStatusRepresentation`](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/apex_class_runtime_industries_cpq_ApiStatusRepresentation.htm) record that contains the status of the request, including the status code and message.|
|`correlationId`|string|Unique identifier attached to requests and messages, allowing reference to a specific transaction or event chain.|
|`resultCategoryList`|Apex-defined|List of filtered category records. See [CategoryOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/apex_class_runtime_industries_cpq_CategoryOutputRepresentation.htm).|
|`resultListCount`|integer|Number of category records in the result.|

## Example

Here's a sample input to call this invocable action from Apex code.


```nolang
Invocable.Action action = Invocable.Action.createStandardAction('getCategories');

ConnectApi.UserContextInputRepresentation userContext = new ConnectApi.UserContextInputRepresentation();
userContext.accountId = '001xx000003GYiEAAW';

runtime_industries_cpq.ContextDataInput data = new runtime_industries_cpq.ContextDataInput();
String nodeNameVal = 'Quote__c';
Map<String,Object> nodeDataVal = new Map<String,Object>();
nodeDataVal.put('id',(Object)'0Q0xx0000004CDsCAM');
nodeDataVal.put('businessObjectType',(Object)'Quote');
data.nodeName = nodeNameVal;
data.nodeData = nodeDataVal;
List<runtime_industries_cpq.ContextDataInput> contextData= new List<runtime_industries_cpq.ContextDataInput>();
contextData.add(data);
runtime_industries_cpq.AdditionalContextData additionalContextDataOut = new runtime_industries_cpq.AdditionalContextData();
additionalContextDataOut.additionalContextData = new List<runtime_industries_cpq.ContextDataInput>();
additionalContextDataOut.additionalContextData.add(data);

action.setInvocationParameter('catalogId', '0ZSxx0000000002GAA');
action.setInvocationParameter('correlationId', '9cbb9650-48c5-11ed-96d1-0afcf185843b');
action.setInvocationParameter('userContextInputRepresentation', userContext);
action.setInvocationParameter('enableQualificationProcedure', True);
action.setInvocationParameter('qualificationProcedureName', 'CatQual02');
action.setInvocationParameter('contextDefinitionName', 'CategoryCD');
action.setInvocationParameter('contextMappingName', 'ProductDiscoveryMapping');
action.setInvocationParameter('additionalContextData', additionalContextDataOut);
//action.setInvocationParameter('categoryDepth', 4);
//action.setInvocationParameter('parentCategoryId', '0ZGxx0000000001GAA');

List<Invocable.Action.Result> results = action.invoke();
System.debug('Search Action + '+results);
```

Here's a sample response when you call this action.


```nolang
[
  {
    "actionName": "getCategories",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "resultCategoryList": [
        {
          "sortOrder": null,
          "qualificationContext": {
            "reason": "Category is not qualified because one or more field(s) do not match the qualification criteria. Fields:- CategoryId - 0ZGxx0000000001GAA quotename - null Max_Number_of_Employees - 1500 Min_Number_of_Employees - 1500",
            "isQualified": false
          },
          "parentCategoryId": null,
          "name": "Laptops",
          "isNavigational": true,
          "id": "0ZGxx0000000001GAA",
          "hasSubCategories": true,
          "description": null,
          "childCategories": [],
          "catalogId": "0ZSxx0000000002GAA"
        },
        {
          "sortOrder": null,
          "qualificationContext": {
            "reason": null,
            "isQualified": true
          },
          "parentCategoryId": null,
          "name": "Desktops",
          "isNavigational": true,
          "id": "0ZGxx0000000002GAA",
          "hasSubCategories": false,
          "description": null,
          "childCategories": [],
          "catalogId": "0ZSxx0000000002GAA"
        },
        {
          "sortOrder": null,
          "qualificationContext": {
            "reason": null,
            "isQualified": true
          },
          "parentCategoryId": null,
          "name": "Accessories",
          "isNavigational": true,
          "id": "0ZGxx0000000003GAA",
          "hasSubCategories": false,
          "description": null,
          "childCategories": [],
          "catalogId": "0ZSxx0000000002GAA"
        }
      ],
      "resultListCount": 3,
      "apiStatusOutputRepresentation": {
        "statusMessage": null,
        "statusCode": "FetchedDetailsSuccessfully",
        "messages": []
      },
      "correlationId": "9cbb9650-48c5-11ed-96d1-0afcf185843b"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

