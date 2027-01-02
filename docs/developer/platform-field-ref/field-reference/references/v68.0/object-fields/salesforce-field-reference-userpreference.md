---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 111576cdf57301eb105825efc24307611a94b6aa8c9f10c67a353ed3103befbe
title: UserPreference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-userpreference.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-userpreference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92d6b75487cbede617afe9083a451cb64f52d23bc391676f4c78e0a4a11323b6
products:
  - Salesforce Platform
---

# UserPreference

Represents a functional preference for a specific user in your organization.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserPreference](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userpreference.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Id`|User Preference ID|id| |18| | |
|`Preference`|Preference|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |
|`Value`|Value|textarea| |10000| | |

