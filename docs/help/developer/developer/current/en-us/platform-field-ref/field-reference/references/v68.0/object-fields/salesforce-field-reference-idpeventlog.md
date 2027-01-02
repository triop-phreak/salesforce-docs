---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7b4f044ed04c3fb9507cc8adeeb4eebc364f58e92c139e42226322f50df7e12
title: IdpEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-idpeventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-idpeventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d218067b1d866c1ed541a31259383550fb3352262eb2ad3126d1b828cf74ce7e
products:
  - Salesforce Platform
---

# IdpEventLog

Represents the Identity Provider Event Log. This log records both problems and successes with inbound SAML or OpenID Connect authentication requests from another app provider. It also records outbound SAML responses when Salesforce is acting as an identity provider. This object is available in API version 39.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [IdpEventLog](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_idpeventlog.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AppId`|Connected App ID|reference| |18| | |
|`AuthSessionId`|Auth Session ID|reference| |18| | |
|`ErrorCode`|Status|picklist| |40| | |
|`Id`|Event Log Entry ID|id| |18| | |
|`IdentityUsed`|Identity Used|string| |765| | |
|`InitiatedBy`|Usage Type|picklist| |40| | |
|`OptionsHasLogoutUrl`|Has Logout URL|boolean| | | | |
|`SamlEntityUrl`|Entity ID|string| |1500| | |
|`SsoType`|SSO Type|picklist| |40| | |
|`Timestamp`|Timestamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |

