---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15682ba1f8453062a59ec6d7cce7bb33cfcafae79cc121ffc554ba5c5cb5e4ab
title: CustomOneTimePasswordDeliveryResult Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/customonetimepassworddeliveryresult/apex-enum-auth-customonetimepassworddeliveryresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-auth-customonetimepassworddeliveryresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5dbacfa4c487b6aaff37a7c035bb69d15b1733aab65b584979a50282506c0e9b
products:
  - Salesforce Platform
---

# CustomOneTimePasswordDeliveryResult Enum

Indicates the status of an attempt to send a one-time password (OTP) to an external user via a custom messaging provider.

## Usage

To use this feature, contact Salesforce Customer Support.

This enum specifies the result of the `sendOneTimePassword` method in an implementation of the `Auth.CustomOneTimePasswordDeliveryHandler` interface.

## Enum Values

The following are the values of the `Auth.CustomOneTimePasswordDeliveryResult` enum.

|Value|Description|
|-----|-----------|
|`COUNTRY_BLOCK`|Indicates that the user’s phone number has a country code that Salesforce doesn’t support.|
|`EXCEPTION`|Indicates that the handler threw an exception.|
|`INVALID_PHONE_NUMBER`|Indicates that the user’s phone number isn’t valid. For example, it’s in the wrong format or contains characters that aren’t numbers.|
|`MESSAGE_LIMIT_EXCEEDED`|Indicates that your Experience Cloud site reached the message limit allowed by your license.|
|`PROVIDER_ERROR`|Indicates an error with the custom OTP service.|
|`SUCCESS`|Indicates that the OTP message was successfully sent to the user.|

