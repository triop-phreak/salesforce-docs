---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4696a9fa8d26f33cd21885dc79e4965c0ab5d64dd67bb5f2836456f9e97cfec5
title: Sync Ignored Fields Custom Metadata type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/meta-sync-ignored-fields__mdt.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/meta-sync-ignored-fields__mdt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44c435ce90366a5acd88b932b05b2114f7bfe7dbfb85d58421268730521a40cc
products:
  - Consumer Goods
---

# Sync Ignored Fields Custom Metadata type

Represents the specific fields of Salesforce objects omitted during the synchronization process.

## Version

Sync Ignored Fields custom metadata type components are available in API version 59.0 and later.

## Special Access Rules

To access this metadata type, you must enable the Consumer Goods license and install the Consumer Goods Cloud Mobile Sync package in your org.

## Fields

### Label

-   **Field Type**: string
-   **Description**: Label for the ignored field record.

### Client_App_Id__c

-   **Field Type**: string
-   **Description**: A unique client ID to differentiate between various syncing sources.

### Field_Api_Name__c

-   **Field Type**: string
-   **Description**: Name of the field to ignore during sync process.

### Object_Api_Name__c

-   **Field Type**: string
-   **Description**: Name of the object containing the field to ignore during sync process.

