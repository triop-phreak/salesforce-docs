---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2ff2bfeae38184bf5fae676df5f660949139bec7ced2beed3abf257636f3490
title: EmbeddedServiceDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-embeddedservicedetail.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-embeddedservicedetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24007eff8862b1702a387724180c32d06bef7da97206616036003a3bd6dc1dbb
products:
  - Salesforce Platform
---

# EmbeddedServiceDetail

Represents a metadata catalog object that exposes fields from the underlying Embedded Service setup objects defined in each EmbeddedServiceConfig deployment for guest users. Guest users don’t have direct access to the Embedded Service setup objects. Available in API version 39.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EmbeddedServiceDetail](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_embeddedservicedetail.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AvatarImg`|Avatar Image URL|string| |255| | |
|`ContrastInvertedColor`|Contrast Inverted Color|string| |255| | |
|`ContrastPrimaryColor`|Contrast Primary Color|string| |255| | |
|`CustomMinimizedComponent`|Custom Minimized Component Developer Name|string| |18| | |
|`CustomPrechatComponent`|Custom Prechat Component Developer Name|string| |18| | |
|`DurableId`|Embedded Service Durable ID|string| |255| | |
|`FieldServiceConfirmCardImg`|Field Service Confirmation Card Image URL|string| |255| | |
|`FieldServiceHomeImg`|Field Service Home Image URL|string| |255| | |
|`FieldServiceLogoImg`|Field Service Logo Image URL|string| |255| | |
|`Font`|Font|string| |255| | |
|`FontSize`|Font Size|picklist| |255| | |
|`Height`|Height|int|9| | | |
|`Id`|Embedded Service ID|id| |18| | |
|`IsFieldServiceEnabled`|Enabled|boolean| | | | |
|`IsLiveAgentEnabled`|Enabled|boolean| | | | |
|`IsOfflineCaseEnabled`|Offline Case Enabled|boolean| | | | |
|`IsPrechatEnabled`|Pre-Chat Enabled|boolean| | | | |
|`IsQueuePositionEnabled`|Queue Position Enabled|boolean| | | | |
|`NavBarColor`|NavBar Color|string| |255| | |
|`NavBarTextColor`|NavBar Text Color|string| |255| | |
|`OfflineCaseBackgroundImg`|Offline Case Background Image URL|string| |255| | |
|`PrechatBackgroundImg`|Pre-Chat Background Image URL|string| |255| | |
|`PrimaryColor`|Primary Color|string| |255| | |
|`SecondaryColor`|Secondary Color|string| |255| | |
|`SecondaryNavBarColor`|Secondary NavBar Color|string| |255| | |
|`ShouldHideAuthDialog`|Hide Authentication Dialog|boolean| | | | |
|`ShouldShowExistingAppointment`|Show Existing Appointment|boolean| | | | |
|`ShouldShowNewAppointment`|Show New Appointment|boolean| | | | |
|`Site`|Site|string| |18| | |
|`SmallCompanyLogoImg`|Small Company Logo Image URL|string| |255| | |
|`WaitingStateBackgroundImg`|Waiting State Background Image URL|string| |255| | |
|`Width`|Width|int|9| | | |

