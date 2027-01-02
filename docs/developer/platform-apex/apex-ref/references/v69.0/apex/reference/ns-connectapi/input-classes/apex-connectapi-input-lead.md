---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9eb96477b9610e6fe430fdaecbe7f0c9a8356bc51b7be403613c002841aa71c5
title: ConnectApi.LeadInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-lead.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-lead.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8b528495f47ed9a05431fa56389cb000d6eb16b71001c45c124b5d2779667ea
products:
  - Salesforce Platform
---

# ConnectApi.LeadInput

Contains information about a lead or guest user.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`company`|String|The company of the lead.|Optional|53.0|
|`email`|String|The email address of the lead.|Optional|53.0|
|`extendedFields`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ExtendedFieldInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-extended-field.md)>|Use to add values to any of the fields, including custom fields.|Optional|53.0|
|`firstName`|String|The first name of the lead.|Optional|53.0|
|`lastName`|String|The last name of the lead.|Optional|53.0|
|`phone`|String|The phone number of the lead.|Optional|53.0|

