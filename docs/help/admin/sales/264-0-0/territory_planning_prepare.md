---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 195431b692ab19f5146ffae8f934ffe23df69aaf3c6df4d2f3a7a21bae785446
title: Preparing for Territory Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c75b2b038cd7884bfed03d9d2b8d0a1c8728d0a8a3d7efc70b33eb38a1a06f0
description: Get systems, processes, and people in place before you import data and create your territory models in Territory Planning. Before you begin, confirm that you installed Salesforce Maps and gave users access to it and to Territory Planning.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Preparing for Territory Planning

Get systems, processes, and people in place before you import data and create your territory models in Territory Planning. Before you begin, confirm that you installed Salesforce Maps and gave users access to it and to Territory Planning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

1. **[Configure Options for Data Management](https://help.salesforce.com/s/articleView?id=sales.territory_planning_prepare_data_management.htm&release=264.0.0&type=5)**  
    Control how Territory Planning loads, processes, and shows data.
2. **[Designate an OAuth User for Data Processing and Optimizations](https://help.salesforce.com/s/articleView?id=sales.territory_planning_prepare_access.htm&release=264.0.0&type=5)**  
    Assign yourself or a colleague as the OAuth user. Territory Planning processes data management and alignment optimizations through the OAuth user on Salesforce Maps servers. That way, nobody’s affected during intensive system processing.
3. **[Add Trusted IP Ranges to the OAuth User’s Profile](https://help.salesforce.com/s/articleView?id=sales.sales_planning_setup_trusted_ip_ranges.htm&release=264.0.0&type=5)**  
    If your org enforces IP restrictions, add the trusted IP ranges to the OAuth user’s profile so that your org can reach the backend services required by Sales Planning and Salesforce Maps products.
4. **[Set Up Collaboration Among Teammates](https://help.salesforce.com/s/articleView?id=sales.territory_planning_prepare_collaboration.htm&release=264.0.0&type=5)**  
    Encourage collaboration in territory plans and alignments by enabling feed tracking for Salesforce Maps. And let teammates interact directly on a map in Territory Planning.
5. **[Add and Create Roles for Users Assigned to Sales Territories](https://help.salesforce.com/s/articleView?id=sales.territory_planning_prepare_roles.htm&release=264.0.0&type=5)**  
    Let your sales and service teams assign specific territory team roles from Salesforce to areas in Territory Planning. Each role that you create maps to a territory team role. After you create alignments and publish them to Sales Territories, assigned users and their roles appear in Salesforce territory models.
6. **[Create Area Types for Territory Planning](https://help.salesforce.com/s/articleView?id=sales.territory_planning_prepare_area_types.htm&release=264.0.0&type=5)**  
    Map each area in Territory Planning to a territory type in Sales Territories. When you publish an alignment, Territory Planning uses the area’s type. Blank or invalid area types use the default territory type that you select when you publish.
7. **[Configure Options for Publishing Alignments](https://help.salesforce.com/s/articleView?id=sales.territory_planning_prepare_publishing_options.htm&release=264.0.0&type=5)**  
    Select the alignment publishing destinations that you want to appear in Territory Planning. Specify who can publish alignments to those destinations and whether to require approval for publishing alignments.
8. **[Setting Up Approvals for Alignments and Publishing](https://help.salesforce.com/s/articleView?id=sales.territory_planning_prepare_approval.htm&release=264.0.0&type=5)**  
    Determine how your teams approve changes to alignments using an approval method that meets your company’s requirements in Territory Planning. And designate who can publish approved alignments.

#### See Also

- [_Salesforce Help_: Installing and Giving Access to Salesforce Maps](https://help.salesforce.com/articleView?id=salesforce_maps_setup_install_and_give_access.htm&language=en_US)