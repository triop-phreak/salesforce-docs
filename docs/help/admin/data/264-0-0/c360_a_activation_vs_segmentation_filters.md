---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d20bf136a10441e15fa4cd99097eee667fd35e3e7c9a67d6e5b3f850d57377e
title: Segmentation Filters vs. Activation Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_activation_vs_segmentation_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_activation_vs_segmentation_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffcd366fcd250267328e2eb165eb593a469d4cb6dd9ef455932917d1373143b8
description: Segmentation and activation use different filters for different purposes. Apply filters to a segment to narrow your audience. Use activation filters to narrow down relevant values with related attributes that personalize messages.
products:
  - Data 360
release: "264"
---
# Segmentation Filters vs. Activation Filters

Segmentation and activation use different filters for different purposes. Apply filters to a segment to narrow your audience. Use activation filters to narrow down relevant values with related attributes that personalize messages.

For example, as an online retailer, you want to run an email campaign targeting your customers that have purchased video games in the past 2 months. You want to personalize the message by including the product name of the video game that the customer most recently purchased.

Begin the process in segmentation by applying filter criteria to narrow your audience to customers who have purchased video games in the past 2 months.

In activation, add the Product Name related attribute to include the product names of the items that the customers have purchased. However, during the past 2 months, customers could have made other purchases in addition to video games. To include only video game purchases in the email, apply a filter to the attribute, such as **Product Category is equal to Video Games**. If you don’t apply a filter to the attribute, other products that the customer has purchased are included in the email.

#### See Also

- [_Salesforce Help_: Segmentation Filter Examples](https://help.salesforce.com/s/articleView?id=c360_a_examples_of_segmentation_filters.htm&type=5&language=en_US)