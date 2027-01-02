---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b640da4cc0103a940fb4d40110b1e4d7bfddd92e0c3b257ffe7569c5822855fc
title: ConnectedApplication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-connectedapplication.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-connectedapplication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: add95f1414248ec18c60edc19eeab97518b77fe51b9cc0d74f90eebf216caa5f
products:
  - Salesforce Platform
---

# ConnectedApplication

Represents a connected app and its details; all fields are read-only.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ConnectedApplication](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_connectedapplication.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Connected App ID|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MobileSessionTimeout`|Lock App After|picklist| |40| | |
|`MobileStartUrl`|Mobile Start URL|url| |2400| | |
|`Name`|Connected App Name|string| |80| | |
|`NamedUserUvidTimeout`|Named User Uvid Timeout|picklist| |40| | |
|`OptionsAllowAdminApprovedUsersOnly`|AllowAdminApprovedUsersOnly|boolean| | | | |
|`OptionsCodeCredentialGuestEnabled`|CodeCredentialGuestEnabled|boolean| | | | |
|`OptionsFullContentPushNotifications`|FullContentPushNotifications|boolean| | | | |
|`OptionsHasSessionLevelPolicy`|HasSessionLevelPolicy|boolean| | | | |
|`OptionsIsInternal`|isInternal|boolean| | | | |
|`OptionsRefreshTokenValidityMetric`|RefreshTokenValidityMetric|boolean| | | | |
|`OptionsTokenExchangeManageBitEnabled`|TokenExchangeManageBitEnabled|boolean| | | | |
|`PinLength`|PIN Length|picklist| |40| | |
|`RefreshTokenValidityPeriod`|Refresh Token Policy:|int|9| | | |
|`StartUrl`|Start URL|url| |2400| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UvidTimeout`|Uvid Timeout|picklist| |40| | |

