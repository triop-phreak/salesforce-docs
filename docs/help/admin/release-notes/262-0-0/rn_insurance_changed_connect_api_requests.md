---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9cf09e0d6cd345c7823bc0c2d298eaeff0a0ef10361564c068b6cbee87f540aa
title: Changed Connect REST APIs in Digital Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_insurance_changed_connect_api_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_changed_connect_api_requests.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8936955ce7c666d9ab08c53742b6c5d900847b8f250f682c9239fcc01c436e7c
description: Enhance underwriting process by defining rule-specific details in the request to target precise constraints for insurance product clauses and control how underwriting rules are evaluated.
products:
  - Cross Cloud
release: "262"
---
# Changed Connect REST APIs in Digital Insurance

Enhance underwriting process by defining rule-specific details in the request to target precise constraints for insurance product clauses and control how underwriting rules are evaluated.

## Changed Connect REST API Request Bodies

These request bodies have these new properties.

Insurance Create Underwriting Rules Input

`ruleKey`—Key of the variable defined in CML (Constraint Modeling Language) that represents the constraint for the insurance product clause. If not specified, the API generates the rule key based on the defined product clause.

Insurance Underwriting Rule Group Input

`ruleEngineType`—Engine type to use for underwriting rules, such as Business Rule Engine or Constraint Engine.

Product Surcharge Post Input

`sequenceNumber`—Order in which surcharges are calculated when multiple surcharges are applied to a product.

Product Surcharge Patch Input

`sequenceNumber`—Order in which surcharges are calculated when multiple surcharges are applied to a product.

## Changed Connect REST API Response Body

This response body have these new properties.

Insurance Underwriting Rule Result

`evaluationFailureTaskGroup`—Identifier for the FulfillmentStepDefinitionGroup that's executed when the rule result fails.

`evaluationSuccessTaskGroup`—Identifier for the FulfillmentStepDefinitionGroup that's executed when the rule evaluates successfully.

`lineItemDetails`—Details of the policy line items on which the rule executed successfully.

`lineItemIds`—IDs of the policy line items on which the rule executed successfully.