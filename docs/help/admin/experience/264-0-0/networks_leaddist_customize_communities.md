---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ccce36ac4d849549479d53e25a6ad064d0278f1de2767656e63fe4f3a2c38dc
title: Customize Partner Central for Lead Distribution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_leaddist_customize_communities.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_leaddist_customize_communities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d64cd0c9d6a06b407966c86ab21cb3ebba5c4500375abb3078c4889e56ab45b9
description: Partner Central comes predesigned to support lead distribution. Verify that the Lead Inbox component works with your lead queue and list view and test the lead distribution process.
products:
  - Experiences
release: "264"
---
# Customize Partner Central for Lead Distribution

Partner Central comes predesigned to support lead distribution. Verify that the Lead Inbox component works with your lead queue and list view and test the lead distribution process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

1. In your Partner Central site, go to the Home page in Experience Builder.
2. Click the Lead Inbox component and select the lead list view you want to display and link to. Configure other properties in the Property Editor.
3. To save your changes, publish the site.
4. Log in as a partner to test the lead distribution process.
    
    - Create a few test leads that match the assignment rules for the lead queue.
    - Make sure that the leads show up in the lead inbox queue and list view.
    - Accept a lead. Accepting a lead makes the partner the owner of the lead.
    - Verify that the lead shows up in the partners list view.