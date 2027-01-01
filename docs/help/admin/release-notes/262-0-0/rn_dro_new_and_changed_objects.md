---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1b899fa457d54001d73d02b303a3eda8b1a3f6a498d7410042e38e7075b41f3
title: New and Changed Objects in Dynamic Revenue Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_dro_new_and_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_new_and_changed_objects.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acc481299606e4c4a7eab30a8849e9f0cde7ab0d517bdd5f10244ca07c8fb6f2
description: Do more with these new and changed Dynamic Revenue Orchestrator objects.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Objects in Dynamic Revenue Orchestrator

Do more with these new and changed Dynamic Revenue Orchestrator objects.

## New Objects

Get information about the period during which a fulfillment asset configuration is applicable

Use the new FulfillmentAssetStatePeriod object.

Get information about the key-value pair of a fulfillment asset attribute applicable during a specific asset state period

Use the new FulfmtAssetStatePeriodAttr object.

## Changed Objects

Specify the reference identifier of a fulfillment asset

Use the new FulfillmentAssetReference field on the existing FulfillmentOrderProduct object.

Specify the number of fulfillment assets before assetization

Use the new FulfillmentAssetStartQuantity field on the existing FulfillmentOrderProduct object.

Specify the number of fulfillment assets after assetization

Use the new FulfillmentAssetEndQuantity field on the existing FulfillmentOrderProduct object.

Specify the fulfillment asset to which this fulfillment asset state period applies

Use the new FulfillmentAsset field on the existing FulfillmentAssetStatePeriod object.

Indicate the start time of the state period

Use the new StartTime field on the existing FulfillmentAssetStatePeriod object.

Indicate the end time of the state period

Use the new EndTime field on the existing FulfillmentAssetStatePeriod object.

Specify the fulfillment product quantity applicable for the state period

Use the new Quantity field on the existing FulfillmentAssetStatePeriod object.

Indicate if the state period is superseded and the record is replaced by a newer version due to updates by the fulfillment process

Use the new IsSuperseded field on the existing FulfillmentAssetStatePeriod object.

Specify the fulfillment asset period applicable to the record

Use the new FulfillmentAssetStatePeriod field on the existing FulfmtAssetStatePeriodAttr object.

Specify the value of the fulfillment asset state period attribute

Use the new AttributeValue field on the existing FulfmtAssetStatePeriodAttr object.

Specify the name of the fulfillment asset state period attribute

Use the new AttributeName field on the existing FulfmtAssetStatePeriodAttr object.

Specify the definition of the fulfillment asset state period attribute

Use the new AttributeDefinition field on the existing FulfmtAssetStatePeriodAttr object.

Store the reference identifier of the selected picklist value

Use the new AttributePicklistValue field on the existing FulfmtAssetStatePeriodAttr object.

Specifies the date and time when the fulfillment asset state period attribute record was created

Use the new CreatedDate field on the existing FulfmtAssetStatePeriodAttr object.

Specifies the date and time when the fulfillment asset state period attribute record was last modified

Use the new LastModifiedDate field on the existing FulfmtAssetStatePeriodAttr object.

Specifies the user who created the fulfillment asset state period attribute record

Use the new CreatedBy field on the existing FulfmtAssetStatePeriodAttr object.

Specifies the user who last modified the fulfillment asset state period attribute record

Use the new LastModifiedBy field on the existing FulfmtAssetStatePeriodAttr object.

Specify the start time of the current fulfillment asset state period

Use the new ConfigurationStartTime field on the existing FulfillmentAsset object.

Specify the end time of the current fulfillment asset state period

Use the new ConfigurationEndTime field on the existing FulfillmentAsset object.

Specify the fulfillment asset state period currently applicable for the fulfillment asset

Use the new CurrentConfiguration field on the existing FulfillmentAsset object.

Indicate if the fulfillment asset's configuration data is tracked in a time-aware or time-agnostic manner

Use the new IsTimeAware field on the existing FulfillmentAsset object.

Specify the reference identifier of the fulfillment asset

Use the new FulfillmentAssetReference field on the existing FulfillmentOrderLineItem object.

Store the number of fulfillment assets before assetization

Use the new FulfillmentAssetStartQuantity field on the existing FulfillmentOrderLineItem object.

Store the number of fulfillment assets after assetization

Use the new FulfillmentAssetEndQuantity field on the existing FulfillmentOrderLineItem object.

Specify the time from when this decomposition relationship is valid

Use the new StartTime field on the existing AssetFulfillmentDecomp object.

Specify the time until when this decomposition relationship is valid

Use the new EndTime field on the existing AssetFulfillmentDecomp object.

Specify the time from when this asset relationship is valid

Use the new StartTime field on the existing FulfillmentAssetRelationship object.

Specify the time until when this asset relationship is valid

Use the new EndTime field on the existing FulfillmentAssetRelationship object.

Specify a unique ID to refer and track decomposition rules across different systems

Use the new GlobalIdentifier field on the existing Fulfillment Step Definition object.

Specify the custom configuration context given by the designer

Use the new CustomConfigParameter field on the existing Fulfillment Step Definition object.

Specify the custom configuration context set by the designer in the FulfillmentStepDefinition record

Use the new CustomConfigParameter field on the existing Fulfillment Step object.