---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53a703902fcc389584f6363bd9fe8a8651a7478c356e7254927740a9f506819c
title: Check Required Registration Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_register_contacts_devices/mc_next_register_contacts_devices_check_fields.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_register_contacts_devices_check_fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2504d92c168a285e57c436b0c171a5b614e391930a427fa7d54849637dc89bc6
products:
  - Marketing Cloud Engagement
---
# Check Required Registration Fields

A registration is considered invalid if it doesn’t contain all the required fields, or if there are errors in the required fields. If a registration is invalid, the device is set to an inactive or opted-out state.

1. To verify that the registration information is properly recorded, review how to test and validate registrations.

**note:** Registrations are asynchronous. The SDK can receive a successful `201` response from the server, which indicates that it received the registration request. However, it can’t determine whether the server successfully processed the request or if it marked the registration as invalid.

This code sample shows an example of a registration request.

```json
{
  "mobileAppVersion": "10.0.0",
  "dateTimeInDevice": "2025-11-20T12:40:58.623Z",
  "deviceVersion": "18.5",
  "partyIdentificationName": "Testing-Name",
  "devicePlatform": "iPhone OS",
  "deviceId": "5784dd5a-053e-4d23-a05e-6abfbeb4dfb0",
  "locale": "en_US",
  "partyIdentificationNumber": "123456",
  "deviceModel": "iPhone13",
  "registrationId": "6241b7d1-8d42-4aa4-bbe9-7607cf7092b0",
  "deviceTimeZone": "Asia/Kolkata",
  "mobileAppName": "SDKExplorer",
  "eventId": "0fb1e9d5-9e92-4e95-82ec-5f5e4544d35c",
  "mobileAppId": "com.exacttarget.sdkx",
  "pushEnabled": true,
  "deviceSystemToken": "f3658491895d40c79377120332bb9b3dexample",
  "sdkVersion": "1.0.0",
  "partyIdentificationType": "Testing-iOS",
  "attributes": [
    {
      "key": "CODE",
      "value": "FREE99"
    }
  ]
}
```
