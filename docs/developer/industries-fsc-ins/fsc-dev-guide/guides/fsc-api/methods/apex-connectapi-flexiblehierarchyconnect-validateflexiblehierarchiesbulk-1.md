---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1ab1ddb65f6447c8c8632777668126e1424ad1e8916e8b3b127a7ad836bca51
title: validateFlexibleHierarchiesBulk(flexibleHierarchyBulkValidationInputRepresentation)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/methods/apex-connectapi-flexiblehierarchyconnect-validateflexiblehierarchiesbulk-1.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-flexiblehierarchyconnect-validateflexiblehierarchiesbulk-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95e12ba2d80c5eb47de20d3833748c21dbe8769d38a7db6ffb5d24c5f15e1926
products:
  - Financial Services
---

# `validateFlexibleHierarchiesBulk(flexibleHierarchyBulkValidationInputRepresentation)`

Validate multiple flexible hierarchies asynchronously by providing a list of IDs, applying filter criteria, or selecting all draft hierarchies.

This API processes the input parameters in a strict order of precedence.

-   The `shouldIncludeAllHierarchies` parameter takes the highest precedence over `hierarchyIds` and `filters`.
-   If `shouldIncludeAllHierarchies` is set to `false`, then the specified list of `hierarchyIds` are considered for validation.
-   If `shouldIncludeAllHierarchies` is set to `false` and `hierarchyIds` list isn't specified, then the filter parameter is used to select the hierarchies for validation.

## API Version

66.0

## Requires Chatter

No

## Signature

`public static ConnectApi.FlexibleHierarchyBulkValidationRepresentation validateFlexibleHierarchiesBulk(ConnectApi.FlexibleHierarchyBulkValidationInputRepresentation flexibleHierarchyBulkValidationInputRepresentation)`


## Parameters

- _flexibleHierarchyBulkValidationInputRepresentation_

    - : Type: [`ConnectApi.FlexibleHierarchyBulkValidationInputRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/input-classes/apex-connectapi-input-flexible-hierarchy-bulk-validation.md)

      Details of the input representation to validate flexible hierarchies in bulk asynchronously.

## Return Value

Type: [`ConnectApi.FlexibleHierarchyBulkValidationRepresentation`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/output-classes/apex-connectapi-output-flexible-hierarchy-bulk-validation.md)

## Example


```nolang
//DEFINE CONDITION - 0
ConnectApi.FlexibleHierarchyBulkValidationFilterInputRepresentation condition0;
= new ConnectApi.FlexibleHierarchyBulkValidationFilterInputRepresentation(); 
condition0.column = '';
condition0.operator = '';
condition0.value = '';

//DEFINE CONDITION - 1
ConnectApi.FlexibleHierarchyBulkValidationFilterInputRepresentation condition1;
= new ConnectApi.FlexibleHierarchyBulkValidationFilterInputRepresentation();
condition1.column = '';
condition1.operator = '';
condition1.value = ''; 

//DEFINE CONDITION - 2
ConnectApi.FlexibleHierarchyBulkValidationFilterInputRepresentation condition2;
= new ConnectApi.FlexibleHierarchyBulkValidationFilterInputRepresentation(); 
condition2.column = '';
condition2.operator = '';
condition2.value = '';

//PROVIDE ALL THE CONDITIONS TO THE FILTER
ConnectApi.FlexibleHierarchyFiltersInputRepresentation filters = new ConnectApi.FlexibleHierarchyFiltersInputRepresentation();

filters.conditions = new List<ConnectApi.FlexibleHierarchyBulkValidationFilterInputRepresentation>();
conditions.add(condition1);
conditions.add(condition2);
conditions.add(condition3);

//PROVIDE THE EXPRESSION TO EVALUATE THE CONDITIONS
filters.expression = "0 AND 1 AND 2";

//DEFINE INPUT REPRESENTATION TO BE PROVIDED TO THE REQEUST
ConnectApi.FlexibleHierarchyBulkValidationInputRepresentation inputRep = new ConnectApi.FlexibleHierarchyBulkValidationInputRepresentation();
inputRep.shouldIncludeAllHierarchies = false;
inputRep.filters = filters;

//CALL THE API
ConnectApi.FlexibleHierarchyBulkValidationRepresentation requestStatus = ConnectApi.FlexibleHierarchyConnect.validateFlexibleHierarchiesBulk(inputRep);

//RETRIEVE THE ASYNC REQUEST ID TO TRACK THE BULK VALIDATION JOB
String asyncRequestId = requestStatus.asyncRequestId;
System.debug('Async Request ID: ' + asyncRequestId);

ConnectApi.FlexibleHierarchyStatusRepresentation status =
requestStatus.responseStatus;

System.debug('Status Code:'+status.statusCode);
System.debug('Message :'+status.message);
```

