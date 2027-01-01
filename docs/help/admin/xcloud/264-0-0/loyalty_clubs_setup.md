---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9012a188c2b27f03aa9f26ad75262648d61fff1ec231ca7f111c43bfcedbf25
title: Club Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_clubs_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_clubs_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a68b270170143a555d67201f6bcd40e1b218a7122da66cc9ddca3854cdc5cf6c
description: Learn about the necessary prerequisites for clubs and the audience of clubs.
products:
  - Loyalty Management
release: "264"
---
# Club Setup

Learn about the necessary prerequisites for clubs and the audience of clubs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Advanced</td></tr></tbody></table>

## Prerequisites for Creating Clubs

Before you set up a club, work with your admin to complete the prerequisites.

- Permissions: Assign users the Loyalty Management and the Manage Loyalty Programs permission sets to give them access to the Clubs Management app and permissions to create clubs.
- Clubs related list: Turn on the Interest-Based Clubs setting to view the Clubs related list under a loyalty program. You can update the related list on the page layout from the Lightning App Builder.
    
    For more details on customizing page layouts, see [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&language=en_US)
    
    You can add flexibility and control by using a dynamic related list. When you configure a dynamic related list, configure these options.
    
    - Parent Record: Loyalty Program
    - Related List: Loyalty Tier Groups
    - Related List Label: Clubs
    - Related List Fields: Add fields such as Name, Description, Start Date, End Date, and Active.
    
    For more details dynamic related lists, see [Create Dynamic Related Lists in Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_create_dynamic_related_list.htm&language=en_US)
- Duration: Set up the values for the timeframe within which a customer must pay the club membership fees. Duration is a dynamic enum field and you can configure the picklist values such as monthly, quarterly, and yearly. For more details about adding picklist values using Object Manager, see [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US). Use the Membership Duration Type picklist field under the Loyalty Tier Membership Fee Option Object.
- Payment model: Set up the values for the type of payment that a customer can use for club membership. Payment Model is a dynamic enum field and you can configure the picklist values such as cash, loyalty currency, or cash and loyalty currency. For more details about adding picklist values using Object Manager, see [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US). Use the Fee Type picklist field under the Loyalty Tier Membership Fee Option Object.

## Club Audience

- Customers who are a part of specific Data Cloud segments, campaigns, and actionable lists
- Members of specific tiers within a loyalty program