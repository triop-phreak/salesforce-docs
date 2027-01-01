---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7f0a40bc82fb7c8da2c031d476d2e1b2029c7cc5c61c4177ad950d420a31c68
title: A/B Test Participation Triggers for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ab_test_participation_triggers.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_participation_triggers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c61fa1b888f77b781aaddf7a7eb1f1d439f81c6aa6e871835d8c77fad1608e99
description: A participation trigger is the shopper action that places a shopper in an A/B test, such as entering the site, viewing a category page or the homepage, or calling a pipeline. Choose the trigger that matches where shoppers see the test experience, because B2C Commerce calculates metrics only after a shopper participates.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# A/B Test Participation Triggers for B2C Commerce

A participation trigger is the shopper action that places a shopper in an A/B test, such as entering the site, viewing a category page or the homepage, or calling a pipeline. Choose the trigger that matches where shoppers see the test experience, because B2C Commerce calculates metrics only after a shopper participates.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Use this information when you set **Participation Trigger** in [Create an A/B Test for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_an_ab_test.htm&release=264.0.0&type=5 "Create an A/B test to compare storefront experiences across groups of shoppers. Set the participation trigger, expiration, key metrics, schedule, and qualifying customer groups, and then configure test segments.").

Triggers can be:

- Site Entrance / Customer Login
- Category Page View
- Homepage View
- Pipeline Call

## Site Entrance / Customer Login Triggers

The customer triggers participation for an A/B test _without_ customer group qualification as soon as the customer accesses the site.

The customer triggers participation for an A/B test _with_ customer group qualification when the customer logs in.

For example, a merchant wants to show two different banners within the storefront header. Banner 1 offers _Free Shipping on Orders over $150_ with a corresponding promotion. Banner 2 offers _10% off orders over $150_ with a corresponding promotion. The merchant configures an A/B test as follows:

- Trigger = Site Entrance / Customer Login: A customer enters an A/B test when the customer accesses the storefront.
- Control Group = 10%: Represents the normal site experience header and promotion
- Segment A = 45%: Free shipping banner
- Segment B = 45%: 10% banner

When the customer accesses the site, the customer is immediately placed in one of the three test groups because the header banner is persistent throughout the storefront. The statistics are significant because customers always see the header.

## Category Page View Triggers

The customer triggers participation when they view the category page for one of the configured categories. This means that a call was made to _Search-Show?cgid=xxxx_ for one of the configured category IDs.

For example, a merchant wants to show two different banners on the Kids category page within the storefront. Banner 1 offers _Buy one kid's winter hat, get one free_ with a corresponding promotion. Banner 2 offers _20% off_ on kid's winter hats. The merchant configures an A/B test as follows:

- Trigger = Category Page View: A customer enters an A/B test when the customer accesses the category page.
- Control Group = 10%: Represents the normal site experience header and promotion
- Segment A = 45%: buy one get one (BOGO) banner
- Segment B = 45%: 20% banner

The customer is only assigned to one of the three test groups if the customer actually views the Kids category page. If the customer doesn't view this page, no metrics are collected.

## Homepage View Triggers

To trigger participation, the customer views the default storefront URL (that is, "/") or the Home-Show pipeline.

For example, a merchant wants to show two different banners on the home page within the storefront. Banner 1 offers _Free Shipping on Orders over $150_ with a corresponding promotion. Banner 2 offers _10% off orders over $150_ with the corresponding promotion. The merchant configures an A/B test as follows:

- Trigger = Homepage View: A customer enters an A/B test when accessing the home page.
- Control Group = 10%: Represents the normal site experience header and promotion
- Segment A = 45%: Free shipping banner
- Segment B = 45%: 10% banner

The customer is only assigned to one of the three test groups by actually viewing the home page. If the customer doesn't view this page, no metrics are collected.

## Pipeline Call Triggers

The customer triggers participation when a request calls a configured pipeline name and start node (for example, Account-Show). The use of triggers has no effect on the pipeline or scripting API because B2C Commerce request-handling logic executes A/B test triggers.

The participation trigger can't be the same pipeline as one that collects data. Consider how you want to trigger the participation of a user in an A/B test. Reporting an A/B test participation can't be the trigger itself. The pipeline product-show is a good trigger. To use a pipeline as a trigger, use a different pipeline or call a simple pipeline through a remote include, at the appropriate place.

For example, use any of the existing pipelines as a trigger, except for a few reserved pipelines, such as _ReportingEvent-Start_. Or create a simple pipeline containing just a start node and an empty template, and include it in your code as appropriate. Also, to test pipeline triggering, call the pipeline directly in the browser via its pipeline URL.

The pipeline and start node can each have up to 40 characters, and you separate them with a dash.

B2C Commerce also calls the search-show pipeline when a shopper enters a category, so shoppers enter a search test from either a search or a category page view.

For example, a merchant wants to understand how well a particular promotion is doing for its registered customers. The merchant configures a banner within the My Account section as follows:

- Trigger = Pipeline Call
- Control Group = 0%: Represents the normal site experience header and promotion
- Segment A = 50%: (Promotion A, Banner A)
- Segment B = 50%: (Promotion B, Banner B)

The merchant only wants the customer to be assigned to an A/B test when the customer views the My Account section because that’s where the banners A and B appear. For example, a customer goes immediately to a product detail page, adds a product, and checks out. The customer is only put into one of the two A/B test groups by actually accessing My Account and seeing the banner. If this pipeline isn't accessed, the customer is never assigned to either test.

#### See Also

- [A/B Test Participants for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_participants.htm&release=264.0.0&type=5 "Customer groups and the participation expiration determine which shoppers are in an A/B test and how long each shopper stays in the same test segment. Only shoppers who allow tracking are eligible.")
- [Create an A/B Test for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_an_ab_test.htm&release=264.0.0&type=5 "Create an A/B test to compare storefront experiences across groups of shoppers. Set the participation trigger, expiration, key metrics, schedule, and qualifying customer groups, and then configure test segments.")