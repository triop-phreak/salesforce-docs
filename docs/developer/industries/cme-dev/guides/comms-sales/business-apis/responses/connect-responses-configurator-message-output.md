---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2c0ec8191f09fe48fa1d8a55e945acd0e35b1274e326b4bbbc30574b79b121c
title: Configurator Message
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-configurator-message-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-configurator-message-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 707166731b9f54fc23ea716ffaeb59d57b9668d73bc8c1336d546635b742667f
products:
  - Industry Solutions
---

# Configurator Message

Output representation of the messages of a product configurator.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`category`|String|Category or type of the error message. Valid values are:<br/><ul><li>`ArcResolutionService`</li><li>`ArcValidationService`</li><li>`BundleValidation`</li><li>`ConfigurationRules`</li><li>`Pricing`</li></ul>|Small, 60.0|60.0|
|`message`|String|Message that contains the error details.|Small, 60.0|60.0|
|`message​Type`|String|Type of error message. Valid values are:<br/><ul><li>`Error`</li><li>`Info`</li><li>`Warning`</li></ul>|Small, 60.0|60.0|
|`primary​RecordId`|String|Primary record ID that contains the error.|Small, 60.0|60.0|
|`related​RecordId`|String|Related record ID for the error, if any.|Small, 60.0|60.0|

