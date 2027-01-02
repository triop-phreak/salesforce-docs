---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4e15ed626d6b8973eea0fe366b31e5029479bc476b0205934029e969c5d471d
title: RetryCategory Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercepayments/retrycategory/apex-enum-commercepayments-retrycategory.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-commercepayments-retrycategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6817882466d83af086e2d56795d16cef635dd338a747bd8f35b714d646009792
products:
  - Salesforce Platform
---

# RetryCategory Enum

Specifies the retry category.



## Enum Values

The following are the values of the `commercepayments.RetryCategory` enum.

|Value|Description|
|-----|-----------|
|`CardLimit`|Insufficient funds, exceeded spending limits, or other restrictions on the card.|
|`GatewayConnection`|Connectivity or communication errors between systems, including upstream gateway errors.|
|`PaymentInformation`|Missing or incorrect data such as incorrect card numbers, addresses, or currencies.|
|`PaymentProcessing`|Payment account is invalid, closed, restricted, or the transaction was declined for reasons other than insufficient funds.|
|`Security`|Security violations or issues such as fraud, risk, authentication, verification, and authorization.|
|`Unknown`|The payment gateway error code isn't recognized or isn't mapped to a specific category.|

