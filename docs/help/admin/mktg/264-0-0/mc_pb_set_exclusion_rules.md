---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e98796cbf0b266b51ab18ef71912dea7e06f750709593474c3d243d849d7b99
title: Set Exclusion Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_set_exclusion_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_set_exclusion_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ba688f08e0b13754465dc49c49df91efaefd40bcc4f0f33ceb62efb46bf8d93
description: Exclusion rules are conditions that you set to tell Einstein Content Selection when not to select a particular type of asset for a subscriber.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Set Exclusion Rules

Exclusion rules are conditions that you set to tell Einstein Content Selection when not to select a particular type of asset for a subscriber.

1. Click **Add Rule**.
2. Select the asset attribute that contains the value that you want to exclude.
3. Select the value that you want to exclude.
4. Select the consumer attribute that you want to exclude.
5. Select the consumer value that you want to exclude.
6. To add rules, repeat these steps.
7. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_example.png)

Example

Northern Trail Outfitters (NTO), an outdoor adventure apparel company, includes an image asset that shows a coupon offer in its asset catalog file. But NTO’s marketers don’t want to show a coupon offer to a premium customer who has consistently made large purchases, so NTO creates this exclusion rule.

Don’t show assets when:

Asset Attribute = ImageClass, and Asset Value = Coupon AND

Consumer Attribute = LoyaltyLevel, and Consumer Value = Premium

This rule keeps Einstein Content Selection from showing the coupon asset when a customer’s LoyaltyLevel attribute’s value is Premium.

**Example 2**

NTO sells an energy drink that it promotes only to adult customers. NTO has a customer profile attribute to indicate whether a customer is 21 years of age or older. When the customer’s age isn’t known, NTO defaults the profile attribute to under 21 to ensure compliance. NTO creates this exclusion rule.

Don’t show assets when:

Asset Attribute = AgeRestricted, and Asset Value = True AND

Consumer Attribute = 21andOver, and Consumer Value = False

This rule keeps Einstein Content Selection from showing the energy drink asset to customers who are under the age of 21 or whose age is unknown.