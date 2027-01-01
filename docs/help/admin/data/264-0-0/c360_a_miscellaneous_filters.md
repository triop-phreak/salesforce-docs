---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e74a3feaf553367e8ef482c355ad21226049db2723179c8761ea3d6caf3665a
title: Loyalty Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_miscellaneous_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_miscellaneous_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13844577ba40b5760c04d09ddfe4d07fa4d16c5b370a678de381ce75e0758828
description: Here are some examples of common loyalty use cases.
products:
  - Data 360
release: "264"
---
# Loyalty Filters

Here are some examples of common loyalty use cases.

## Reward Recent Loyalty Program Individuals

Find individuals who recently joined your loyalty program and offer special rewards to retain them.

This filter finds individuals who joined your loyalty program in the last 5 months.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Loyalty Program Member | Count | At Least | 1
- Enrollment Date | Last Number of Months | 5

![Joined Loyalty Program in the Last 6 Months Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/JoinedLoyaltyProgramLast6Months.png)

This filter finds individuals who joined your loyalty program in the last 5 months and have greater than $200 in Grand Total Amount.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Loyalty Program Member | Count | At Least | 1
- Enrollment Date | Last Number of Months | 5
    
    AND
- Sales Order | Count | At Least | 1
- Grand Total Amount | Is Greater Than | 200

![Joined Loyalty Program in the Last 6 Months and had a Grand Total Purchases Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/JoinedLoyaltyProgramLast6MonthsandGrandTotalPurchases.png)

## Offer Special Discounts to High Status Loyalty Members

This filter finds individuals whose loyalty tier is gold or higher.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Loyalty Member Tier | Count | At Least | 1
- Tier Name | Is In | Gold, Platinum, Diamond

![Loyalty Members with High Status Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/LoyaltyMemberswithHighStatus.png)

## Find Individuals with Member Points

This filter finds individuals with a point balance greater than 1,000.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Loyalty Members Currency | SUM | Point Balance | Is Greater Than | 1000
- Points Balance | Is Greater Than | 0

![Loyalty Member with Points Balance Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/LoyaltyMemberswithPointsBalance.png)

## Find Individuals with Silver Status and Member Points

This filter finds individuals with a silver tier status with more than 2,000 points.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Loyalty Member Tier | Count | At Least | 1
- Tier Name | Is Equal To | Silver
    
    AND
- Loyalty Members Currency | SUM | Point Balance | Is Greater Than | 2000
- Points Balance | Is Greater Than | 0

![Loyalty Member with Points Balance Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/LoyaltyPointProgramwithPointBalance.png)

## Identify Loyalty Members with Gold or Higher Status and High Engagement

This filter finds members who opened or clicked at least 10 emails in the last 2 months.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Email Engagement | Count | At Least | 10
- Engagement Channel Action | Is In | Click, Open
- AND
- Engagement Date Time | Last Number Of Months | 2
    
    AND
- Loyalty Member Tier | Count | At Least | 1
- Tier Name | Is In | Gold, Platinum, Diamond

![Loyalty Members with Engagement Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/LoyaltyMemberswithEngagement.png)

## Find Individuals with More Than 5 Transactions in the Last Year

This filter finds individuals who made more than 5 transactions in the last year.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Loyalty Transaction Journal | Count | At Least | 5
- Transaction Amount | Is Greater Than | 0
- AND
- Activity Date | This Year

![Loyalty Members with Transactions Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/LoyaltyMemberswithTransactions.png)

## Find Members That Made Single Transactions Larger Than $1,000

This filter finds members who made single transactions larger than $1,000.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Loyalty Transaction Journal | Count | At Least | 1
- Transaction Amount | Is Greater Than | 1000

![Loyalty Members with Single Transaction Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/LoyaltyMemberswithSingleTtransaction.png)

## Find Members with Vouchers

This filter finds members who have used a voucher in the last 30 days.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Voucher | Count | At Least | 1
- Discount Percentage | Is Greater Than| 10
- AND
- Used Date | Last Number of Days | 30

![Not used Voucher Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/NotUsedVoucher.png)

## Find Members with a Voucher Expires Soon

This filter finds members who have a voucher expiring in the next 7 days.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Voucher | Count | At Least | 1
- Expiration Date | Next Number of Days | 7

![About to Expire Voucher Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/ExpiringVoucher.png)

## Remind Members That Vouchers Are Usable Soon

This filter finds members who have a voucher with an effective date in the next 5 days.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Voucher | Count | At Least | 1
- Effective Date | Next Number of Days | 5

![Reminder to use Holiday Voucher Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/ReminderHolidayVoucher.png)

#### See Also

- [_Salesforce Help_: Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&release=264.0.0&type=5 "Create, view, and manage data model objects (DMOs). DMOs are fundamental to Data 360. Familiarize yourself with the definitions, concepts, and resources related to DMOs before creating or working with them.")