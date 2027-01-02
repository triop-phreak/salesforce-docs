---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a03fedcebdc9bc93242a491421f02fb41d1f842abe55e47bc5711717cffdbb9f
title: Referral event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/referral-marketing-sdk/ios/ios-mobile-sdk-api-referralevent.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/ios-mobile-sdk-api-referralevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce94f696c74603f5cd451f31057ca7c509b8706acd07a1949d21a813b964215a
products:
  - Marketing
---

# Referral event

Create referral event records when an advocate refers a friend, or when the referred friends sign up or make a purchase.

## Resource


```java
referralEvent(emails:referralCode:eventType:version:devMode)
```

## Signature


```kotlin
public func referralEvent(emails: [String],
                              referralCode: String,
                              eventType: ReferralEventType = .refer,
                              version: String = ReferralAPIVersion.defaultVersion,
                              devMode: Bool = false) async throws -> ReferralEventOutputModel
```

## Input Parameters

|Parameter|Type|Description|
|---------|----|-----------|
|`devMode`|Boolean|Indicates whether the method is run in the developer mode (`true`) or not (`false`).|
|`emails`|String[]|Required. A list of recipient emails to share the referral code with.|
|`eventType`|String|The type of event. Possible values are `Enrollment`, `Purchase`, or `Refer`. The default value is `Refer`.|
|`referralCode`|String|Required. The referral code to share with the recipients.|
|`version`|String|The API version.|

## Return Value

A `ReferralEventOutputModel` instance.


```java
public struct ReferralEventOutputModel: Codable
```

## Sample Output


```nolang
{
   "contactIds":[
      "0031Q00002kCusB"
   ],
   "referralIds":[
      "0wi1Q000000ljna"
   ],
   "referralStage":"Friend Completes First Purchase",
   "transactionJournalIds":[
      "0lV1Q0000019gJg",
      "0lV1Q0000019gJh"
   ],
   "voucherId":"0kD1Q000000keXVUAY"
}
```

## Output Parameters

[Referral Event Output](https://developer.salesforce.com/docs/marketing/responses/connect-responses-referral-event-output.md)

