---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cc89d1965378af09ac01376786ac691637f1469ef333bef052762dea8a93a60
title: Define Eligible Activities to Extend Activity-Based Points Validity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_loyalty_eligible_activities_extend_currency_validity.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_eligible_activities_extend_currency_validity.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b20bd331066f493a9c3ce44b6498864ecb7a3d7d0418e714847b152611bd0412
description: Specify the eligible activities that extend the point validity of activity-based, redeemable currencies by using journal types and subtypes. For example, extend members’ activity dates when there are transactions only with the Accrual type and the Purchase subtype. The Data Processing Engine definition, Identify and Update Activity Dates for Loyalty Program Members, uses these records to calculate and update members' point expiration dates.
products:
  - Cross Cloud
release: "262"
---
# Define Eligible Activities to Extend Activity-Based Points Validity

Specify the eligible activities that extend the point validity of activity-based, redeemable currencies by using journal types and subtypes. For example, extend members’ activity dates when there are transactions only with the Accrual type and the Purchase subtype. The Data Processing Engine definition, Identify and Update Activity Dates for Loyalty Program Members, uses these records to calculate and update members' point expiration dates.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Loyalty Management.

**How:** Clone the Data Processing Engine definition, Identify and Update Activity Dates for Loyalty Program Members, and then schedule it to run periodically. Then, on the Loyalty Program page, use the Eligible Journal Types for Activity-Based Expiration related list to define the qualifying activities.

#### See Also

- [_Salesforce Help_: Define Activities That Extend Activity-Based Points Validity](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_extend_activity_based_points_validity.htm&language=en_US)