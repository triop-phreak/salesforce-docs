---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cab2b3d89ec2ddc99c127a7d913df05626c8ca91af8dd7d05e88d2823fe2ce40
title: Insurance Product Comparison Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-insurance-product-comparison-output.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-insurance-product-comparison-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4df7c732f867417ebd686c375887bd5fc31e2fbc6ac0e239f9818d3c3bff8b83
products:
  - Health
---

# Insurance Product Comparison Output

The response body for the insurance product comparison request.

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`is​Success`|Boolean|Indicates whether the comparison request was successful (`true`) or not (`false`).|
|`message`|String|Error message returned if the request is unsuccessful.|
|`plans`|List\<Insurance Plan Representation>|List of insurance plans being compared.|

## Insurance Plan Representation

This representation details the specifics of an individual insurance plan.

|Property Name|Type|Description|
|-------------|----|-----------|
|`contri​bution​Cost​Attributes`|List\<Cost Attribute Representation>|List of cost-related attributes such as copays and deductibles.|
|`coverages`|List\<Insurance Coverage Representation>|Various benefits and services covered under this plan.|
|`member​Product​Code`|String|Product code associated with the plan member.|
|`memberProductId`|String|Salesforce ID of the member product.|
|`name`|String|Display name of the insurance plan.|
|`product​Code`|String|Unique code for the insurance product.|
|`product​Id`|String|Salesforce ID of the insurance product.|

## Cost Attribute Representation

Represents a specific cost component of a plan, such as a premium or copay.

|Property Name|Type|Description|
|-------------|----|-----------|
|`name`|String|Name of the cost attribute (for example, CoPay).|
|`value`|String|Monetary value or percentage associated with the attribute.|

## Insurance Coverage Representation

Details a specific medical service or benefit covered by the plan.

|Property Name|Type|Description|
|-------------|----|-----------|
|`name`|String|Name of the covered service (for example, Preventive Care and Wellness).|
|`product​Code`|String|Code for the specific coverage product.|
|`product​Id`|String|Salesforce ID of the coverage product.|

