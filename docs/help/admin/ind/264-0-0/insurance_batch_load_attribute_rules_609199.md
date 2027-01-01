---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad8251127528f960a7f81e555afe4579aa702b0abfa622101e83bbc6f223e1d4
title: Batch Load Attribute Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_batch_load_attribute_rules_609199.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_batch_load_attribute_rules_609199.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66ed8109230bd61c0be00486a996a698071a3fa9f579fc45d6fc8c53844087af
description: You can write scripts to batch load attribute rules directly into the database.
products:
  - Insurance
release: "264"
---
# Batch Load Attribute Rules

You can write scripts to batch load attribute rules directly into the database.

Before you start putting your script together, put together a plan that contains:

- PCI IDs for all coverages you want to add rules to on coverages, insured items, and insured parties
    
    or
    
    Product IDs for all coverage specs, insured items, and insured parties you want to add rules to
- Product IDs for all root products with product-level attributes you want to add rules to
- AttributeUniqueCodes for the attributes you want to add rules to
- Values or conditions the rule will apply to
- Type of each rule
- Definition of each rule
- Result of the rule evaluating true and false

When you create your script, make sure of the following:

- Attribute rule data is stored in the `AttributeAssignment__c.RuleData__c` field
- Set `HasRule__c` to true

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

If you've used a SOQL query to extract the rule structure from an org, be aware that the following lines are added by the UI, and are not required when you're using a script to upload rules directly to the database:

- `"$$hashKey"`
- `"validation": {...}`

## Hide Rule Structure

In the UI, a hide rule looks like this:

![Illustrates a Hide rule in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/attribhiderule.jpg)

For hide rules, the following information is stored in the `AttributeAssignment__c.RuleData__c` field:

```
[{
	"ruleType": "Hide",
	"messageType": {},
	"expression": "%ARF.Deductible% == 500",
	"messageText": ""
}]
```

For the expression, enter the condition under which the rule will evaluate to true and Vlocity will hide the attribute from the user. You can use any valid expression put together using standard formula syntax.

## Set Value Rule Structure

In the UI, a set value rule looks like this:

![Illustrates a set value rule in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/attribsetvaluerules.jpg)

For set value rules, the following information is stored in the `AttributeAssignment__c.RuleData__c` field:

```
[{
	"ruleType": "Set Value",
	"messageType": {},
	"expression": "%InsLife.lifeCoveageAmt% == 1000000",
	"messageText": "",
	"valueExpression": "1200000"
}]
```

For the expression, enter the condition under which the rule will evaluate to true. You can use any valid expression put together using standard formula syntax.

The `valueExpression` is the value you want Vlocity to set if the rule condition in the expression field is met. `valueExpression` can be a constant or formula.

## Message Rule Structure

In the UI, a message rule looks like this:

![Illustrates a message rule in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/attribmessagerule.jpg)

For message rules, the following information is stored in the `AttributeAssignment__c.RuleData__c` field:

```
[{
	"ruleType": "Message",
	"messageType": {
		"code": "INFO"
	},
	"expression": "%InsLife.lifeCoveageAmt% == 1000000",
	"messageText": "Maximums is auto set to $1200000 because Coverage Amount is $250000"
}]
```

For the expression, enter the condition under which the rule will evaluate to true and the display the message set in the `messageText` field to the user. You can use any valid expression put together using standard formula syntax.