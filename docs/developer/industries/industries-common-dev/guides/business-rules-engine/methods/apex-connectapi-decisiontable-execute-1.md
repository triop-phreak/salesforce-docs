---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e25eec9ba78c0e660cd55f4e14a3bc44c13a50182b1f83a4a7dde700ff7b79a
title: execute(decisionTableId, DecisionTableInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/methods/apex-connectapi-decisiontable-execute-1.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-decisiontable-execute-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6d296227797d5ed7bd64832de6198b7d6766235f6225b7d91af0660e941139e
products:
  - Industry Solutions
---

# execute(decisionTableId, DecisionTableInput)

Execute an active decision table.

## API Version

51.0

## Requires Chatter

No

## Signature

`public static ConnectApi.DecisionTableOutcome execute(String decisionTableId, ConnectApi.DecisionTableInput DecisionTableInput)`


## Parameters

- _decisionTableId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    ID of the decision table.

- _DecisionTableInput_

  - : Type: [`ConnectApi.DecisionTableInput`](https://developer.salesforce.com/docs/industries/industries-common-dev/input-classes/apex-connectapi-input-decision-table.md)

    A `ConnectApi.DecisionTableInput` object with the lookup conditions. For a versioned CSV decision table, the object can also include lookup options.

## Return Value

Type: [`ConnectApi.DecisionTableOutcome`](https://developer.salesforce.com/docs/industries/industries-common-dev/output-classes/apex-connectapi-output-decision-table-outcome.md)

## Example



```apex

ConnectApi.DecisionTableInput input = new ConnectApi.DecisionTableInput();
input.datasetLinkName = 'DSL1';
input.conditions = new List<ConnectApi.DecisionTableCondition>();
ConnectApi.DecisionTableCondition condition = new ConnectApi.DecisionTableCondition();
condition.fieldName = 'Brand__c';
condition.value = 'Cloud Kicks';
input.conditions.add(condition);
input.options = new ConnectApi.DecisionTableBulkLookupOptions();
input.options.effectiveDate = '2022-12-03T10:15:30Z';
ConnectApi.DecisionTableOutcome output = ConnectApi.DecisionTable.execute('0lDxxxj23444', input);

```
