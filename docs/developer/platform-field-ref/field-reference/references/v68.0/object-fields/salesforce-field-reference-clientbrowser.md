---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53e6a312a6abb2b18250108f3e7538a1b917dca15d4a330ca7c27628ae414f6e
title: ClientBrowser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-clientbrowser.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-clientbrowser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8f73723d1ffa41eaebeaf570bcf522b4ca0703bd3668a8a15531913af1abda1
products:
  - Salesforce Platform
---

# ClientBrowser

Represents a cookie added to the browser upon login, and also includes information about the browser application where the cookie was inserted. This object is available in version 28.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ClientBrowser](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_clientbrowser.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedDate`|Created Date|datetime| | | | |
|`FullUserAgent`|Full User Agent|string| |1024| | |
|`Id`|Client Browser ID|id| |18| | |
|`LastUpdate`|Last Update|datetime| | | | |
|`ProxyInfo`|Proxy Info|string| |1024| | |
|`UsersId`|User ID|reference| |18| | |

