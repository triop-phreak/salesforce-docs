---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b06b3838505008630521362702c3eca1a9b26ce7e846e3f24cea57b2f056416
title: Key Proposal and Pitch Deck Concepts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_manage_proposal_learn.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_proposal_learn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb832745e4c4d919c48cc4dc66ce2ee6e4c0572d222881d1aca87ce517346d6d
description: Before sales reps create proposals and generate pitch decks for their advertisement campaigns, they must understand how proposals and pitch decks work in Salesforce.
products:
  - Media
release: "264"
---
# Key Proposal and Pitch Deck Concepts

Before sales reps create proposals and generate pitch decks for their advertisement campaigns, they must understand how proposals and pitch decks work in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

## How Proposals Work in Media Cloud

In most scenarios, sales reps create proposals after they receive request for proposals (RFPs) for advertisement campaigns from advertisers and agencies. Proposals are modeled as quotes and ad quotes in Salesforce. When a sales rep creates a proposal, a quote and an ad quote is created for the proposal. The quote is associated with the advertisement campaign's opportunity and the ad quote is associated with the quote.

After the sales rep add ad products to a proposal, ad quote lines are created for each ad product. Each ad quote line is associated with the proposal's ad quote.

After the sales rep configures the targeting criteria of the proposal, ad quote line target values are created for each targeting value selected in the criteria. The ad quote line target value are associated with the proposal's ad quote.

## How Pitch Decks Work in Media Cloud

Media Cloud uses the capabilities of Salesforce Document Generation to automate the process of creating pitch decks. A sales rep can create a pitch deck for a proposal or create a pitch deck for multiple proposals of the same advertisement campaign.

Before creating pitch decks, the sales team must ensure that the admin has set up Omnistudio Document Generation to generate pitch decks based on the requirements of the sales team.

After the sales rep generates a pitch deck, the pitch deck is associated to the advertisement campaign's opportunity as an attachment. Sales reps can access their pitch decks at anytime from the Notes and Attachments related list of opportunities.

#### See Also

- [_Salesforce Help_: Configure Salesforce Document Generation for Pitch Decks](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_pitch_deck.htm&release=264.0.0&type=5 "Media planners and sales reps can generate branded pitch decks for their media proposals. To generate pitch decks for media proposals, Salesforce Document Generation is used. Admins have to configure Salesforce Document Generation to enable media planners and sales reps to generate pitch decks in their preferred formats.")