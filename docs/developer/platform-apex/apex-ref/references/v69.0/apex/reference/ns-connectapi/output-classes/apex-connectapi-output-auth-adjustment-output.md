---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 783b039237d108ee93857540ec4046aee50934174e5f31b9219b9c195e25d418
title: ConnectApi.PaymentAuthAdjustmentResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-auth-adjustment-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-auth-adjustment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 721ef2cbe8f25cdbd0ff2264981ccbf61b9ed1bf75181421bfeab9b508223554
products:
  - Salesforce Platform
---

# ConnectApi.PaymentAuthAdjustmentResponse

Authorization Adjustment output representation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`accountId`|String|ID of the account containing the payment authorization being adjusted.|51.0|
|`amount`|Double|Amount of the payment authorization adjustment.|51.0|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the payment authorization adjustment.|51.0|
|`effectiveDate`|Datetime|Date when the authorization adjustment becomes effective.|51.0|
|`id`|String|ID of the PaymentAuthAdjustment record.|51.0|
|`paymentAuthAdjustmentNumber`|String|System-defined reference number.|51.0|
|`requestDate`|Datetime|Date when the authorization adjustment transaction occurred.|51.0|
|`status`|String|Status of the payment authorization adjustment.Possible values are:<ul><li>`Canceled`: The payment authorization reversal has been canceled. The parent authorization has returned to its pre-reversal balance.</li><li>`Draft`: The payment authorization reversal can be edited before applying it against the parent authorization.</li><li>`Processed`: The payment authorization reversal has been finalized.</li></ul>Users can change the status as follows:<ul><li>Draft to Processed</li><li>Processed to Canceled</li><li>Draft to Canceled</li></ul>|51.0|

