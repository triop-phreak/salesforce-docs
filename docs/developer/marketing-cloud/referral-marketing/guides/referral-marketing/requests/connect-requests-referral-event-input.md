---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79947050cd19daa24eb5c637b63a34615f77a53bc05c8d899ee8f7471293c253
title: Referral Event Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/requests/connect-requests-referral-event-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/connect-requests-referral-event-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96a56cbd0d0da75baea32b8cab5e82e5c3aec9994c423676b253859d0d8e6dee
products:
  - Marketing
---

# Referral Event Input

Input representation of the request to create a referral event.

## JSON Examples

Here’s an example of a payload for an event where the existing member refers his friend, Michael Clare.


```nolang
{
   "referralCode":"2G11QW4G-PROMOCODE2809",
   "firstName":"Michael",
   "lastName":"Clare",
   "email":"mclare@salesforce.com",
   "activityDateTime":"2023-09-13T00:00:00",
   "eventType":"Refer",
   "referredPartyJournalSubtype":"Sample Activity",
   "referralAdditionalAttributes":{
      "attributes":{
         "phoneNumber":"1234567890",
         "emailOptOut":true
      }
   }

```

Here’s an example of a payload to know which channel did the referral come from.


```nolang
{
 "referralCode":"2G11QW4G-PROMOCODE2809",
 "contactId": "003xx000004WkhEAAS",
 "firstName":"Michael",
 "lastName":"Clare",
 "email":"michael.clare@salesforce.com",
 "joiningDate":"2021-04-13T00:00:00",
 "eventType": "Purchase",
 "referralChannel":"Facebook",
 "purchaseAmount": 40000,
 "purchaseQuantity": 34,
 "referralAdditionalAttributes" : {
 "attributes": {
 "phoneNumber":"1234567890",
 "PersonHasOptedOutOfEmail": false,
 }
 },
 "transactionJournalAdditionalAttributes": {
 },
 "orderReferenceId": "003xx00000000fxEAA"
}
```

Here’s an example of a payload for an event where Michael Clare signs up for the referral program.


```nolang
{
   "referralCode":"2G11QW4G-PROMOCODE2809",
   "contactId":"003xx000004WkhEAAS",
   "activityDateTime":"2023-09-13T00:00:00",
   "eventType":"Enrollment"
}
```

Here’s an example of a payload for an event where Michael Clare purchases a product.


```nolang
{
   "referralCode":"2G11QW4G-PROMOCODE2809",
   "contactId":"003xx000004WkhEAAS",
   "activityDateTime":"2023-09-13T00:00:00",
   "referralStage":"Purchase",
   "productId":"01txx0000006iGyAAI",
   "purchaseAmount":40000,
   "purchaseQuantity":34,
   "referralAdditionalAttributes":{
      "attributes":{
         "phoneNumber":"1234567890",
         "emailOptOut":true
      }
   },
   "transactionJournalAdditionalAttributes":{
      
   }
}
```

Here’s an example of a payload for an event where the existing member refers multiple friends.


```nolang
{
   "referralCode":"0UGUXMNA-promotiontest098",
   "referralEmails":{
      "emails":[
         "kit.ryan@salesforce.com",
         "amy.sh@salesforce.com"
      ]
   },
   "activityDateTime":"2024-02-12T00:00:00",
   "eventType":"Refer",
   "referralAdditionalAttributes":{
      "attributes":{
         
      }
   },
   "transactionJournalAdditionalAttributes":{
      
   }
}
```

## Properties

### `activityDateTime`

**Type:** String

**Description:** The date and time when the referral event took place.

**Required or Optional:** Optional. This field is required only if the joining date isn’t specified in the request.

**Available Version:** 59.0

### `contactId`

**Type:** String

**Description:** Contact ID of the referred friend.

**Required or Optional:** Optional. Required if the referral record exists.

**Available Version:** 59.0

### `email`

**Type:** String

**Description:** Email address of the referred friend.

**Required or Optional:** Optional. Required only if the contact ID of the referred friend doesn’t exist.

**Available Version:** 59.0

### `eventType`

**Type:** String

**Description:** Type of event completed by the referred friend or advocate. Possible values are:

-   `Enrollment`
-   `Purchase`
-   `Refer`

**Required or Optional:** Required

**Available Version:** 59.0

### `firstName`

**Type:** String

**Description:** First name of the referred friend.

**Required or Optional:** Optional. Required only if the contact ID of the referred friend doesn’t exist.

**Available Version:** 59.0

### `joiningDate`

**Type:** String

**Description:** Date the referred friend joined as a new customer.

This field has been deprecated. In API version 59.0 and later, use the new `activityDateTime` field.

**Required or Optional:** Optional. This field is required only if the activity date and time isn’t specified in the request.

**Available Version:** 59.0

### `lastName`

**Type:** String

**Description:** Family name of the referred friend.

**Required or Optional:** Optional. Required only if the contact ID of the referred friend doesn’t exist.

**Available Version:** 59.0

### `mobilePhone`

**Type:** String

**Description:** Mobile phone of the referral.

**Required or Optional:** Optional

**Available Version:** 68.0

### `optInWhatsApp`

**Type:** Boolean

**Description:** Indicates whether the new customer has opted in to receive WhatsApp messages from the company.

**Required or Optional:** Optional

**Available Version:** 62.0

### `orderReferenceId`

**Type:** String

**Description:** External purchase order ID.

This field is applicable only when the event type is `Purchase`.

**Required or Optional:** Optional

**Available Version:** 59.0

### `productId`

**Type:** String

**Description:** ID of the product purchased by the referral.

This field is applicable only when the event type is `Purchase`.

**Required or Optional:** Optional

**Available Version:** 59.0

### `purchaseAmount`

**Type:** Double

**Description:** Price of the product purchased by the referred friend.

This field is applicable only when the event type is `Purchase`.

**Required or Optional:** Optional

**Available Version:** 59.0

### `purchaseQuantity`

**Type:** Integer

**Description:** Quantity purchased by the referred friend.

This field is applicable only when the event type is `Purchase`.

**Required or Optional:** Optional

**Available Version:** 59.0

### `referralAdditionalAttributes`

**Type:** Map\<String, String>

**Description:** Key value pairs for additional information about the referred friend.

**Required or Optional:** Optional

**Available Version:** 59.0

### `referralChannel`

**Type:** String

**Description:** Channels such as email and social media that are used to refer a friend.

**Required or Optional:** Optional

**Available Version:** 62.0

### `referralCode`

**Type:** String

**Description:** Referral code used by the referred friend to sign up or make a purchase. It’s a combination of the referral code and promotion code in the format, `referralCode-promotionCode`.

**Required or Optional:** Required

**Available Version:** 59.0

### `referralEmails`

**Type:** String[]

**Description:** The email addresses of the referral friends.

**Required or Optional:** Optional

**Available Version:** 59.0

### `referralMobilePhones`

**Type:** String[]

**Description:** The mobile phone numbers of the referral friends.

**Required or Optional:** Optional

**Available Version:** 68.0

### `referralStage`

**Type:** String

**Description:** The event type to consider based on the stage of the referral promotion.

**Required or Optional:** Optional

**Available Version:** 62.0

### `referredPartyJournalSubtype`

**Type:** String

**Description:** The activity for which the referred members are rewarded.

**Required or Optional:** Optional

**Available Version:** 62.0

### `transactionJournalAdditionalAttributes`

**Type:** Map\<String, String>

**Description:** Additional details of the transaction journal that is created for the event.

**Required or Optional:** Optional

**Available Version:** 59.0

### `contactLocale`

**Type:** String

**Description:** Locale for contact for WhatsApp distribution channel.

**Required or Optional:** Optional

**Available Version:** 62.0

### `contactFieldForLocale`

**Type:** String

**Description:** Contact field used for Locale WhatsApp distribution channel.

**Required or Optional:** Optional

**Available Version:** 62.0

