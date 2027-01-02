---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b87a960326a976e611b71fa4612a5c33599c031dd05dea1896cb11e52995b08
title: Referral Form Configuration Step Section Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-form-cnfg-step-section-field.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-step-section-field.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f70e55cd10ca6fab1f03c4adf973f2532ee17d0bd73e9da7a9eca09f7f8d25ac
products:
  - Financial Services
---

# Referral Form Configuration Step Section Field

Output representation of a single field rendered within a step section of a referral form configuration, including display metadata, default value, and runtime behavior.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`apiName`|String|API name of the field.|Big, 67.0|67.0|
|`defaultValue`|String|Default value pre-populated for the field.|Big, 67.0|67.0|
|`description`|String|Descriptive text for the field shown in the form builder to help admins understand the field's purpose. The maximum supported length is 255 characters.|Big, 67.0|67.0|
|`displayAs`|String|Display override for picklist, boolean, or text fields.|Big, 67.0|67.0|
|`helpText`|String|Administrator-configured help text shown below the field.|Big, 67.0|67.0|
|`hidden`|Boolean|Indicates whether the field is hidden from the runtime intake form and preview (`true`) or shown (`false`). Hidden fields are still submitted using their configured default value, which lets administrators satisfy required-field constraints without user input.|Big, 67.0|67.0|
|`id`|String|ID of the field record that's associated with a step section.|Big, 67.0|67.0|
|`isRequired`|Boolean|Indicates whether users must specify a value for this field at runtime (`true`) or not (`false`).|Big, 67.0|67.0|
|`label`|String|Display name of the field.|Big, 67.0|67.0|
|`placeholder`|String|Placeholder text shown inside the field input.|Big, 67.0|67.0|
|`readOnly`|Boolean|Indicates whether the field is shown but locked at runtime so users can't change its pre-filled value (`true`) or is editable (`false`). Read-only fields are still rendered with their configured default value.|Big, 67.0|67.0|
|`sequence`|Integer|Sequence in which the field appears within its step section, starting from 1. Lower values appear first on the screen.|Big, 67.0|67.0|
|`targetObjectApiName`|String|API name of the object referenced by the lookup field.|Big, 67.0|67.0|
|`type`|String|Data type of the field, such as `Text` and `Picklist`.|Big, 67.0|67.0|

