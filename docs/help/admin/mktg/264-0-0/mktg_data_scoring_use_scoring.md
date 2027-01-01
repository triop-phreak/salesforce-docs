---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8a2770096d5b21660ddfa8209c8721bf894be182bfde7c812691b1238a39651
title: Get the Most Out of Scoring in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_data_scoring_use_scoring.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_data_scoring_use_scoring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 443940fb2da1ab6602fba81712e46f975d61f3e38f59eb38cfb3933259d31030
description: After you configure and publish a scoring model, add scoring to your lead and contact pages, share scores with your sales team, and use scores to build segments and create targeted content.
products:
  - Marketing
release: "264"
---
# Get the Most Out of Scoring in Marketing Cloud Next

After you configure and publish a scoring model, add scoring to your lead and contact pages, share scores with your sales team, and use scores to build segments and create targeted content.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

## Add a Scoring Component to a Record Page

An admin can add the Data Cloud Profile Insights component to lead and contact record pages in the Lightning App Builder. Add the component for each score that you want to display: Overall Marketing Score, Marketing Engagement Score, and Marketing Fit Score. See [Page Customization in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_page_layouts_ref.htm&language=en_US). The scoring component isn't available for account record pages.

## Share Scores with Your Sales Team

After you make scoring components available, let your sales team know. Sales teams can use lead scores to help decide which leads are the most likely to convert and which have the highest potential value.

## Use Scores to Create Segments

Target audiences more precisely by including scores in your marketing segments. For example, create a segment of people you know are likely to engage with your content, and target them with specific content. You can also use scores to target people who aren’t engaged but are a good fit for your business. Send them content to encourage engagement, such as a promo code or special event invite. See [Target Audiences](https://help.salesforce.com/s/articleView?id=mktg.mktg_audiences.htm&language=en_US).

## Use Account Scoring Rules

To segment contacts who match your account scoring rules, [create a Data 360 segment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_segment.htm&language=en_US) based on the Unified Individual that uses the account score as a part of the segment criteria.

To use the account score in personalization or flows, configure and use a [data graph](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_data_graphs_using.htm&language=en_US).