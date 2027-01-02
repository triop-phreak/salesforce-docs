---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a98a70330012f3180aaf8741c4f98ce184bf3354bc303451ede9612453b4244
title: FieldServiceOrgSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fieldserviceorgsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fieldserviceorgsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b3319d2a7ec49d72d869451f57cbf6db5b2d2bcc4798a8faa2076b284096d03
products:
  - Salesforce Platform
---

# FieldServiceOrgSettings

Represents the org settings for Field Service, such as Appointment Assistant settings. If Field Service is enabled, the org contains one read-only record of this object. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FieldServiceOrgSettings](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fieldserviceorgsettings.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdsPollingIntervalSec`|Advanced Data Sync Polling Interval (sec)|int|9| | | |
|`ApptAssistantExpiration`|Appointment Assistant Expiration|int|9| | | |
|`ApptAssistantInfoUrl`|Estimated Arrival Time URL|string| |255| | |
|`ApptAssistantRadiusUnit`|Appointment Assistant Radius Unit|picklist| |255| | |
|`ApptAssistantRadiusValue`|Appointment Assistant Radius Value|int|9| | | |
|`ApptAssistantStatus`|Status Update|picklist| |40| | |
|`CanPopulateGoogleAddress`|Send geolocation and map data to Google and Apple|boolean| | | | |
|`CanSendAppCenterCrashReports`|Send crash reports to Microsoft App Center|boolean| | | | |
|`CanStoreMobileAnalytics`|Allow third parties to store mobile analytics data|boolean| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeepLinkPublicSecurityKey`|Deep Link Public Security Key|textarea| |4000| | |
|`DeveloperName`|Name|string| |80| | |
|`DoesAvlCalcInclOvertime`|Allow Service to Calculate the overtime in Resource Availability Calculation|boolean| | | | |
|`DoesAvlCalcInclPrimOnly`|Allow Service to Calculate Primary and Secondary Service territory in Resource Availability Calculation|boolean| | | | |
|`EncryptionInfo`|Encryption Info|textarea| |10000| | |
|`EnrouteStatus`|Enroute Status|string| |40| | |
|`Id`|Field Service Org Settings ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`MobileFeedbackEmails`|Mobile Feedback Email|textarea| |4000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

