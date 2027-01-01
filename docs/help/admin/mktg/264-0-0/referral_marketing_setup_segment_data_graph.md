---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc997a9eaac81636f34b493fc8bd6aa0ae76d80aefd007c12f10731ffdca485e
title: Find an Advocate's Segment with Data Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_marketing_setup_segment_data_graph.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_marketing_setup_segment_data_graph.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab9935494f59859033d904296e9e4fea575f7d99a22a43dbd20655a1580d87ca
description: Use prebuilt data graphs to check whether an advocate belongs to a referral promotion's eligible segment if your company expects a high volume of advocates to join referral promotions simultaneously throughout the day.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Find an Advocate's Segment with Data Graph

Use prebuilt data graphs to check whether an advocate belongs to a referral promotion's eligible segment if your company expects a high volume of advocates to join referral promotions simultaneously throughout the day.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing and <span>Data 360</span></td></tr></tbody></table>

## Install the Referral Marketing Data Graph Unmanaged Package

Referral Marketing provides an unmanaged package named Customer Engagement Data Graphs. You can install the package from [here](http://sf-industries.my.salesforce-sites.com/loyaltydatakit).

## Create Data Graphs from the Referral Marketing Data Kit

A data kit is automatically added to your org after you install the Customer Engagement Data Graphs unmanaged package. Use the data kit to create these data graphs:

- Individuals for Customer Engagement—Enables the Referral A Friend widget and the Referral Advocate Enrollments API to out whether an advocate is part of the promotion's eligible Individual-based segment.
- Loyalty Members for Customer Engagement—Enables the Referral A Friend widget and the Referral Advocate Enrollments API to out whether an advocate is part of the promotion's eligible Loyalty Program Member-based segment.

After the data kits are created, ensure that you save and run them.

See [Create a Data Graph from a Data Kit](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph_data_kit.htm&language=en_US).

## Create Data Graphs from Scratch

You can opt to create the data graphs that are used to find customers' segments on your own. Here's what you must do to ensure that the data graphs can be used to find member segments:

- The API names of the data graphs must be:
    - IndividualsCustomerEngmt for the data graph that's used to find advocates' segments that are segmented on Individual.
    - LoyaltyMembersCustomerEngmt for the data graph that's used to find advocates' segments that are segmented on Loyalty Program Member.
- The data graphs must follow this configuration:
    - IndividualsCustomerEngmt
        - Primary Data Model Object: Individual
        - Related Data Model Objects: Individual > Loyalty Program Member > Loyalty Program Member
        - Primary Key: Individual Id
        - Key Qualifier: Key Qualifier Individual Id
    - LoyaltyMembersCustomerEngmt
        - Primary Data Model Object: Loyalty Program Member
        - Related Data Model Object: Loyalty Program Member
        - Primary Key: Id
        - Key Qualifier: Key Qualifier Id

See [Create a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&language=en_US).