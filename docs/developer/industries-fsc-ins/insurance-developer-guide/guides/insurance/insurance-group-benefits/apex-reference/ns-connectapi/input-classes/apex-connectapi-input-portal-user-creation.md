---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55d176f0c81d6e176893aadeeb52003b740ef013983ad35ba7da73d789ec75cc
title: ConnectApi.PortalUserCreationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-portal-user-creation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-portal-user-creation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcc1b0ac10242797a140d2fc78ac18bd2f9f2f3497270ba04ab62070380038da
products:
  - Insurance
---

# ConnectApi.PortalUserCreationInputRepresentation

Input representation containing the details for creating a portal user.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`emailEncodingKey`|String|Email encoding for the user, such as UTF-8 or ISO-8859-1.|Required|65.0|
|`languageLocaleKey`|String|Language for the user, such as en_US for U.S. English.|Required|65.0|
|`localeSidKey`|String|Locale for the user, which affects the format of dates, times, and numbers.|Required|65.0|
|`profileId`|String|ID of the profile to assign to the new portal user.|Required|65.0|
|`timeZoneSidKey`|String|Time zone for the user, such as America or Los_Angeles.|Required|65.0|

