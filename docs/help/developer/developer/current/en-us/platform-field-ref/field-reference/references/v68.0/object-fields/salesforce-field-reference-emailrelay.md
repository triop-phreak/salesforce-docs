---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e5909103f733c79583e2dccd8eaeb79941d9bb897b5eb6f9e16dd467bbbeb1c
title: EmailRelay
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-emailrelay.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-emailrelay.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1913fb0de7f53ddd7e4e196227df4b27078e41b86cd605a5e56e411fe2a14c8
products:
  - Salesforce Platform
---

# EmailRelay

Represents the configuration for sending an email relay. An email relay routes email sent from Salesforce through your company’s email servers. This object is available in API version 43.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EmailRelay](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_emailrelay.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AuthType`|Auth Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`E360LifecycleState`|E360 Lifecycle State|picklist| |255| | |
|`Host`|Host|string| |255| | |
|`Id`|Email Relay ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsHostMxLookupAllowed`|Enable MX Lookup|boolean| | | | |
|`IsRequireAuth`|Enable SMTP Auth|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastQueriedDate`|Last Queried Date|datetime| | | | |
|`Password`|Password|encryptedstring| |100| | |
|`PlatformType`|Platform Type|picklist| |255| | |
|`Port`|Port|picklist| |255| | |
|`Reason`|Reason|textarea| |1000| | |
|`RelayHealth`|Relay Health|string| |255| | |
|`SpfUpdateElement`|SPF Update Element|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TlsSetting`|TLS Setting|picklist| |255| | |
|`Username`|Username|string| |100| | |

