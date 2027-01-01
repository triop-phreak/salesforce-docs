---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7453d0dca1b79d987fc3ab94445cd26e55d0d99ed3c87d924f431d0bb90ea70
title: New and Changed Objects in Agentforce Media
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_media_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_media_objects.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a661bb56e7b823a9a0eebac8d01f909a197ba327a20faf7199b5990675c70f6
description: Do more with the new and updated Agentforce Media objects.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Objects in Agentforce Media

Do more with the new and updated Agentforce Media objects.

View the information associated with the media type for an ad quote

Use the new AdQuoteMediaTypeProperty object.

View the execution details of an ad operation job, such as its type, status, and the related records

Use the new AdOperationJobRun object.

View the log details of an ad operation job run, such as its type, status, and the related records

Use the new AdOperationJobRunOutcome object.

View the placement of an ad spot during a commercial break

Use the new BreakPlacement field on the AdQuoteLine object.

View the number of total ad quote line units split quantities associated with the ad quote line

Use the new TotAdQuotLineUnitSpltQty field on the AdQuoteLine object.

View the value of total price for the ad quote line units splits associated with the ad quote line

Use the new TotAdQuotLineUnitSpltPrc field on the AdQuoteLine object.

View the number of total ad order item units split quantities associated with the ad order item

Use the new TotAdOrderItmUnitSpltQty field on the AdOrderItem object.

View the value of total price for the ad order item units splits associated with the ad order item

Use the new TotAdOrderItmUnitSpltPrc field on the AdOrderItem object.

View the network to which this channel belongs

Use the new AffiliatedNetwork field on the MediaChannel object.

View the media channel associated with the ad available target segment

Use the new MediaChannel field on the AdAvailableTargetSegment object.

View the price for the ad quote line unit split

Use the new SplitPrice field on the AdQuoteLineUnitsSplit object.

View the total price for the ad quote line unit split

Use the new TotalPrice field on the AdQuoteLineUnitsSplit object.

View the price for the ad order item unit split

Use the new SplitPrice field on the AdOrderItemUnitsSplit object.

View the total price for the ad order item unit split

Use the new TotalPrice field on the AdOrderItemUnitsSplit object.

Specify the coupon code to apply a manual promotion to a cart item

Use the CouponCode field on the existing CartItemPriceAdjustment object.

Specify the date and time to apply a price adjustment to a cart item

Use the AppliedPriceAdjDateTime field on the existing CartItemPriceAdjustment object.

Stores the first name, last name, email, role, and MSISDN of a subscriber in a quote line item recipient

Use the SubscriberFirstName, SubscriberLastName, SubscriberEmail, SubscriberRole, MobStnIntlSbscrbDirNbr fields on the existing QuoteLineItemRecipient object.

Stores the first name, last name, email, role, and MSISDN of a subscriber in an order item recipient

Use the SubscriberFirstName, SubscriberLastName, SubscriberEmail, SubscriberRole, MobStnIntlSbscrbDirNbr fields on the existing OrderItemRecipient object.

Stores the group recipient type in a quote recipient group

Use the RecipientType field on the existing QuoteRecipientGroup object.

View the customer's billing controls in the backend system

Use the existing BillingAccount object.

View the relationship between the account and the billing account

Use the existing AccountBillingAccount object.

View the relationship between the billing accounts and the contacts

Use the existing BillingAccountContact object.