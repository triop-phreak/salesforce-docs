---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d11388f31130ebd346d254a379e70d34b5e8dbd4f321b804706f4f10e482a6b1
title: Create a Buyer Group Based on a Data Segment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_create_data_segment_based_buyer_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_create_data_segment_based_buyer_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19faaaa62768faffcc761494370d720221efe8171acd1f99f52cd295b80e56ea
description: Personalize your customers’ shopping experience by combining the power of Data 360 segments and Commerce buyer groups. Build a targeted customer group using Data 360 segments and associate it with a Commerce buyer group. You can then deliver personalized promotions and content that directly caters to customer needs and interests.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Create a Buyer Group Based on a Data Segment

Personalize your customers’ shopping experience by combining the power of Data 360 segments and Commerce buyer groups. Build a targeted customer group using Data 360 segments and associate it with a Commerce buyer group. You can then deliver personalized promotions and content that directly caters to customer needs and interests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Deploy Commerce B2B data bundles in your org. See [Commerce Data Bundle Mappings](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_data_mappings_commerce_cloud.htm&language=en_US).

Before you begin, [set up Data 360 for Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_datacloud_commerce_setup_b2b_d2c.htm&language=en_US).

1. In the App Launcher, find and select Data 360, and then create and publish a data segment by applying filters to capture the data you need.
    
    You need
    
    Data 360
    
    Admin access to complete this step.
    
    For example, you can use the Sales Order data model object filters to create a data segment of customers who made at least one high-value purchase in the past year. See [Create a Segment in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_segment.htm&language=en_US).
2. If your org is using a version before Summer ’24, add the Data 360 Segment component to the Buyer Group page.
    1. At the top of the page, click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png) and select **Edit Page**.
    2. Drag the Data Cloud Segment component to the Related Lists section.
    3. Save your changes and activate the page.
3. Create a buyer group.
    1. In the navigation sidebar, select a store from the **Store** dropdown.
    2. Select **Customers** | **Buyer Groups**.
    3. Click **New**.
    4. Enter the information, and for the role, select Data 360 Segments.
        
        ![Create a New Buyer Group](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_create_buyer_group_data_cloud_segment.png)
    5. Click **Save**.
    6. In the Related section, under Data 360 Segments, click **Assign**.
    7. In the Assign Data 360 segments window, select one or more data segments, and click **Assign**.
        
        ![Assign Segments](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_assign_data_cloud_segments.png)

You can now create targeted promotion campaigns and associate them to the segmented buyer group. See [Add a Promotion Segment](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_assign.htm&language=en_US).

You can also create targeted content on your storefront and make it visible only to the specific buyer group. To configure dynamic visibility rules for storefront components, see [Control When a Component Is Visible](https://help.salesforce.com/s/articleView?id=commerce.comm_expressions_visibility.htm&language=en_US).

#### See Also

- [Add Accounts to a Buyer Group for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_add_buyer_accounts_to_buyer_group.htm&release=264.0.0&type=5 "To give multiple accounts access to the same store, price books, and entitlements, create a buyer group and add the accounts.")