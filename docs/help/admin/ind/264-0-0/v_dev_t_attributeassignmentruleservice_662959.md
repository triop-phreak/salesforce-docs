---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: befe9500f944ee9e1cae2bb1fe472c8998b3cfd6957a3cfa78ade13591d1bf16
title: AttributeAssignmentRuleService
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_attributeassignmentruleservice_662959.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_attributeassignmentruleservice_662959.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e569a028974698fa286bb998cec9fe84b6751c7bb757ef3f7b22b2ac408d14a7
description: Run attribute assignment rules for a specific record or as a batch job for an sObject type.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# AttributeAssignmentRuleService

Run attribute assignment rules for a specific record or as a batch job for an sObject type.

**Interface**

VlocityOpenInterface

**Sample Code**

```
// Start a Batch job for the Account Object
AttributeAssignmentRuleService aars = AttributeAssignmentRuleService();
aars.invokeMethod('createBatch', new Map<String, Object>{'sObjectType'=> 'Account'}, new Map<String, Object>());
// Run the Assignment Rules for a single Record
AttributeAssignmentRuleService aars = AttributeAssignmentRuleService();
aars.invokeMethod('updateRecord', new Map<String, Object>{'Id'=> 'a0L6A0000006XKNUA2'}, new Map<String, Object>());
```

**Related Implementations**

None