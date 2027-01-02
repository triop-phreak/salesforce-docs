---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cad112570c0597dc6ed6fcd70b32dc8d195cd474c81bc60b871b1d2ac02f37c5
title: ActivityUsrConnectionStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-activityusrconnectionstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-activityusrconnectionstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9aa3c84dd5c5bd75c07e567189ea4382dec53118a8727667663da7f0ee722a4f
products:
  - Salesforce Platform
---

# ActivityUsrConnectionStatus

Represents the status of the email connections for Einstein Activity Capture users. You can also see whether users accepted the required terms of service to capture emails. This object is available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActivityUsrConnectionStatus](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_activityusrconnectionstatus.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ConfigurationName`|Configuration Name|string| |18| | |
|`ConnectivityStatus`|Connection Status|picklist| |255| | |
|`ContactsSynced`|Number of contacts synced|int|9| | | |
|`EmailAddress`|Email Address|string| |18| | |
|`EventsSynced`|Number of events synced|int|9| | | |
|`ExternalId`|External Id|string| |255| | |
|`GlobalOauthTermsState`|GlobalOauth Terms State|picklist| |255| | |
|`Id`|ActivityUsrConnectionStatus Id|id| |18| | |
|`IsTermsOfServiceAccepted`|Is Terms Of Service Accepted|boolean| | | | |
|`RecommendedActionDescription`|Recommended Action Description|string| |755| | |
|`RecommendedActionTitle`|Recommended Action Title|string| |255| | |
|`UserId`|User Id|string| |18| | |
|`UserName`|User Name|string| |18| | |
|`UserOnboardingStatus`|User Onboarding Status|string| |18| | |

