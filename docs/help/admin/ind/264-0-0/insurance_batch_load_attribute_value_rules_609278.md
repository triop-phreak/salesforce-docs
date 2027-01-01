---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 464c4e7dac4cfb7c8fe1c59017cc5652d54e8f663258a2d40accf810660acc85
title: Batch Load Attribute Value Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_batch_load_attribute_value_rules_609278.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_batch_load_attribute_value_rules_609278.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9da2e9e64470febf812b0126167cb866529b9931063c262a98b48a95ed42e86b
description: An attribute value rule is a rule you assign to one specific attribute value.
products:
  - Insurance
release: "264"
---
# Batch Load Attribute Value Rules

An attribute value rule is a rule you assign to one specific attribute value.

The only rule type that's valid for attribute values is Hide. In the UI, an attribute value rule looks like this:

![Illustrates the attribute values for Hide.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/attribvaluerule.jpg)

For example, you have a coverage on a health insurance product with a Copay attribute. On one or more health insurance products, you've listed values for the Copay attribute of $10, $20, $25, and $100. You can attach a rule to any of these specific values. For example, on the Outpatient Surgery coverage in a health plan, you can attach a rule to the $10 copay that specifies that if Deductible < = $1000, the rule evaluates to true and the $10 copay is hidden from the user.

Attribute value rules are stored in the AttributeAssignment\_\_c.ValidValuesData\_\_c field. For any value that has an attached rule, a rule node is stored in the field.

We recommend that you use `"value":"thisattributevalue"` to identify values to attach rules to. The `"id":"idvalue"` varies per coverage and product, and isn't a reliable hook to use to batch load the correct rules to the correct attribute values.

Before you start putting your script together, put together a plan that contains:

- PCI IDs (for product child level rules ) or Product IDs (for spec level rules) for all coverages you want to add attribute value rules to on coverages, insured items, and insured parties
    
    or
    
    Product IDs for all coverage specs, insured items, and insured parties you want to add attribute value rules to
- Product IDs for all root products with product-level attributes with values you want to add rules to
- AttributeUniqueCodes for the attributes that have values you want to add rules to
- Values the rule will apply to
- Definition of each rule

When you create your script, make sure that the attribute value rule data is stored in the `AttributeAssignment__c.ValidValuesData__c` field.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

If you've used a SOQL query to extract the rule structure from an org, be aware that the following lines are added by the UI, and are not required when you're using a script to upload rules directly to the database:

- `"$$hashKey"`
- `"validation": {...}`

## Attribute Value Rule Structure

For all attribute value rules, the following information is stored in the `AttributeAssignment__c.ValidValuesData__c` field:

```
[{
		"isAvailable": true,
		"id": 0,
		"displayText": "30",
		"value": "30",
		"isDefault": false,
		"showRules": false,
		"rules": []
	},
	{
		"isAvailable": true,
		"value": "90",
		"isDefault": true,
		"displayText": "90",
		"id": 1,
		"showRules": false,
		"rules": []
	},
	{
		"isAvailable": true,
		"value": "180",
		"isDefault": false,
		"displayText": "180",
		"id": 2,
		"showRules": true,
		"rules": [{
			"ruleType": "Hide",
			"messageType": {},
			"expression": "%InsLife.lifeCoveageAmt% = 250000",
			"messageText": ""
		}]
	}
]
```