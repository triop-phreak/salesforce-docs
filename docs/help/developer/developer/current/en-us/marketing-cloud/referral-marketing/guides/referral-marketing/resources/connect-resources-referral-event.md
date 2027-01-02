---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9899913d0af9349a6ad25142a5288b68ecfe91819000940b61e0004928343403
title: Referral Event (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/resources/connect-resources-referral-event.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/connect-resources-referral-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a2fb9130efbf14a099d79dd3d818bea1e43f470e74bc485e3789747923a26c9
products:
  - Marketing
---

# Referral Event (POST)

Create referral event records when an advocate refers a friend, or when referred friends sign up or make a purchase.

## Special Access Rules

To use this resource, your org must have person accounts enabled.

## Resource


```nolang
/referral-program/referral-event
```

Resource Example:


```nolang
https://yourInstance.salesforce.com/services/data/v68.0/referral-program/referral-event
```

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example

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

### JSON Example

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

### JSON Example

Here’s an example of a payload for an event where Michael Clare signs up for the referral program.


```nolang
{
   "referralCode":"2G11QW4G-PROMOCODE2809",
   "contactId":"003xx000004WkhEAAS",
   "activityDateTime":"2023-09-13T00:00:00",
   "eventType":"Enrollment"
}
```

### JSON Example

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

### JSON Example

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

## Request Body Properties

### `activityDateTime`

The date and time when the referral event took place.

Type: String. Optional. This field is required only if the joining date isn’t specified in the request. Available in version 59.0.

### `contactId`

Contact ID of the referred friend.

Type: String. Optional. Required if the referral record exists. Available in version 59.0.

### `email`

Email address of the referred friend.

Type: String. Optional. Required only if the contact ID of the referred friend doesn’t exist. Available in version 59.0.

### `eventType`

Type of event completed by the referred friend or advocate.

Possible values are:

-   `Enrollment`
-   `Purchase`
-   `Refer`

Type: String. Required. Available in version 59.0.

### `firstName`

First name of the referred friend.

Type: String. Optional. Required only if the contact ID of the referred friend doesn’t exist. Available in version 59.0.

### `joiningDate`

Date the referred friend joined as a new customer.

This field has been deprecated. In API version 59.0 and later, use the new `activityDateTime` field.

Type: String. Optional. This field is required only if the activity date and time isn’t specified in the request. Available in version 59.0.

### `lastName`

Family name of the referred friend.

Type: String. Optional. Required only if the contact ID of the referred friend doesn’t exist. Available in version 59.0.

### `mobilePhone`

Mobile phone of the referral.

Type: String. Optional. Available in version 68.0.

### `optInWhatsApp`

Indicates whether the new customer has opted in to receive WhatsApp messages from the company.

Type: Boolean. Optional. Available in version 62.0.

### `orderReferenceId`

External purchase order ID.

This field is applicable only when the event type is `Purchase`.

Type: String. Optional. Available in version 59.0.

### `productId`

ID of the product purchased by the referral.

This field is applicable only when the event type is `Purchase`.

Type: String. Optional. Available in version 59.0.

### `purchaseAmount`

Price of the product purchased by the referred friend.

This field is applicable only when the event type is `Purchase`.

Type: Double. Optional. Available in version 59.0.

### `purchaseQuantity`

Quantity purchased by the referred friend.

This field is applicable only when the event type is `Purchase`.

Type: Integer. Optional. Available in version 59.0.

### `referralAdditionalAttributes`

Key value pairs for additional information about the referred friend.

Type: Map\<String, String>. Optional. Available in version 59.0.

### `referralChannel`

Channels such as email and social media that are used to refer a friend.

Type: String. Optional. Available in version 62.0.

### `referralCode`

Referral code used by the referred friend to sign up or make a purchase. It’s a combination of the referral code and promotion code in the format, `referralCode-promotionCode`.

Type: String. Required. Available in version 59.0.

### `referralEmails`

The email addresses of the referral friends.

Type: String[]. Optional. Available in version 59.0.

### `referralMobilePhones`

The mobile phone numbers of the referral friends.

Type: String[]. Optional. Available in version 68.0.

### `referralStage`

The event type to consider based on the stage of the referral promotion.

Type: String. Optional. Available in version 62.0.

### `referredPartyJournalSubtype`

The activity for which the referred members are rewarded.

Type: String. Optional. Available in version 62.0.

### `transactionJournalAdditionalAttributes`

Additional details of the transaction journal that is created for the event.

Type: Map\<String, String>. Optional. Available in version 59.0.

### `contactLocale`

Locale for contact for WhatsApp distribution channel.

Type: String. Optional. Available in version 62.0.

### `contactFieldForLocale`

Contact field used for Locale WhatsApp distribution channel.

Type: String. Optional. Available in version 62.0.

## Response Body for POST

[Referral Event](https://developer.salesforce.com/docs/marketing/referral-marketing/responses/connect-responses-referral-event-output.md)

