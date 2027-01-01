---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2d955a8445304544938760c57672a0d5e5a55fee7847751a7d3eba0f56bf931
title: Create Data Graphs for Promotions Segment Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_promotions_management_setup_segment_data_graph.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_setup_segment_data_graph.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 770767881438dc462bfd84115d0f8adc17ade94df039c09dfbe2b3ea94feb5da
description: If you want promotion APIs to use Data Graphs to identify the Data Cloud segments that a customer is a part of, create data graphs by using the unmanaged package or from scratch.
products:
  - Loyalty Management
release: "264"
---
# Create Data Graphs for Promotions Segment Verification

If you want promotion APIs to use Data Graphs to identify the Data Cloud segments that a customer is a part of, create data graphs by using the unmanaged package or from scratch.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management and Data Cloud</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)

Important We recommend that you use Query API for multiple data spaces for segment verification. See [Set Up Data Cloud Segment Verification for Promotions](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_segment_ways.htm&language=en_US).

## Install the Loyalty Management Data Graph Unmanaged Package

Loyalty Management provides an unmanaged package named Customer Engagement Data Graphs. You can install the package from [here](http://sf-industries.my.salesforce-sites.com/loyaltydatakit).

## Create Data Graphs from the Loyalty Management Data Kit

Loyalty Management Data Kit is automatically added to your org after you install the Customer Engagement Data Graphs unmanaged package. Use the data kit to create these data graphs:

- Individuals for Customer Engagement—Enables the Eligible Promotions API to find the Individual-based segments that customers belong to for pricing promotions.
- Loyalty Members for Customer Engagement—Enables the Eligible Promotions API to find the Loyalty Program Member-based segments that customers belong to for pricing promotions.

After the data kits are created, ensure that you save and run them.

See [Create a Data Graph from a Data Kit](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph_data_kit.htm&type=5&language=en_US).

## Create Data Graphs from Scratch

You can opt to create the data graphs that are used to find customers' segments on your own. Here's what you must do to ensure that the data graphs can be used to find member segments:

- The API names of the data graphs must be:
    - IndividualsCustomerEngmt for the data graph that's used to find customers' segments that are segmented on Individual.
    - LoyaltyMembersCustomerEngmt for the data graph that's used to find customers' segments that are segmented on Loyalty Program Member.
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

See [Create a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&type=5&language=en_US).