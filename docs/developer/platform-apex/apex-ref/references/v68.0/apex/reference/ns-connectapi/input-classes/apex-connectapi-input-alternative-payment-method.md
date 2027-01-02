---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff7388249d7942ab92e5d49f2cae365e41e26138f9de504d5f356add4df707c2
title: ConnectApi.AlternativePaymentMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-alternative-payment-method.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-alternative-payment-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6530f80303c279c207c2ede1b8e6bed1089dfda71b238e128ade418e15dbf097
products:
  - Salesforce Platform
---

# ConnectApi.AlternativePaymentMethod

A payment method that doesn't have a defined Salesforce entity such as CardPaymentMethod or DigitalWallet. Common examples of alternative payment methods include CashOnDeliver, Klarna, and Direct Debit. AlternativePaymentMethod functions the same as any other type of payment method for processing transactions in the payment gateway.

Subclass of [ConnectApi.BasePaymentMethodRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-base-payment-method.md)

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`accountId`|String|Salesforce Payments account to which this payment method is linked.|Required|54.0|
|`comments`|String|Details about a record added by a user. Maximum of 1,000 characters.|Optional|54.0|
|`email`|String|Email address of the card holder.|Optional|54.0|
|`gatewayToken`|String|A unique, alphanumeric ID, called a token, that a payment gateway generates when it first processes a payment. The token replaces the actual payment data so that the data is kept secure. This token is stored as encrypted text, and can be used for recurring payments.|Required|54.0|
|`gatewayToken​Details`|String|Detailed information about the gateway token.|Required|54.0|
|`name`|String|Name that you assign to the payment method object.|Optional|54.0|

