---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48a968d3f7f5ba2c04af20c65be00b184a2620a93bb69d9fd6987c8d618f371c
title: Customize Partner Central for Deal Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_dealreg_customize_partnercetral.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_dealreg_customize_partnercetral.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 466d32aba0147b8ec2204457da6988494ed1cf1e936a99faf67e99277b14ca45
description: Partner Central comes predesigned to support deal registration. Use the Quick Create button to share a global action to submit registered deals. The template contains lead and deal list views for partner users.
products:
  - Experiences
release: "264"
---
# Customize Partner Central for Deal Registration

Partner Central comes predesigned to support deal registration. Use the Quick Create button to share a global action to submit registered deals. The template contains lead and deal list views for partner users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

1. In your Partner Central site, go to the Home page in Experience Builder.
2. Click the **Quick Create** component and add another global action. By default, a New Account action is added. Click it and select the [global action](https://help.salesforce.com/s/articleView?id=experience.networks_deal_reg_global_actions.htm&release=264.0.0&type=5 "Create a global action to allow partners to register deals from Experience Cloud sites. Partner Central comes with a Quick Create button that you can add the global action to so partners can register deals.") you created for partners to register deals.
3. To save your changes, publish the site.
4. Log in as a partner to test the deal registration process.
    1. Submit a couple registered deals from the Quick Create button.
    2. In a different browser, log in to see if the approval workflows are working. Approve or reject a deal.
    3. Back in the site, check the lead and deal list views as partner.