---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 874b71c9956c3d90fa1f1b02bb72445ddd26959d35267f2afd4b94e4a8386eed
title: Apply Customer Groups to Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_apply_customer_groups_to_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_apply_customer_groups_to_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9803cfbec0c5adbf55bf33296b9d82de0a7378e4b50a696cd7b135ee37d441b
description: Merchants can create targeted promotions tailored for specific customer groups, for example veterans, teachers, which are defined in their customer records. By using the customerGroup attribute, shared across the SPI and Salesforce fields, merchants can efficiently apply these targeted promotions to groups of customers. This functionality is supported via Point of Sale's SPIs and Salesforce Sales Cloud (SFSC). For NetSuite customers, contact a Retail Cloud representative for custom mapping instructions.
products:
  - Commerce
release: "264"
---
# Apply Customer Groups to Promotions

Merchants can create targeted promotions tailored for specific customer groups, for example veterans, teachers, which are defined in their customer records. By using the customerGroup attribute, shared across the SPI and Salesforce fields, merchants can efficiently apply these targeted promotions to groups of customers. This functionality is supported via Point of Sale's SPIs and Salesforce Sales Cloud (SFSC). For NetSuite customers, contact a Retail Cloud representative for custom mapping instructions.

Prerequisites

- Modern POS App Build: 9.2.1 or higher
- Platform Support: iPad
- Offline Support: No

Customer groups are established in the customer CRM system during profile lookup. Through our custom Customer Signup layout, associates can collect this information when signing up a new customer.

1. Configure a custom layout to capture Customer Groups.
    1. In the merchant's external system, configure Point of Sale's Clienteling SPI. Then, configure the endpoints in CMS by going to **Integrations** | **Custom Connectors** .
    2. In CMS, configure a Customer Signup layout by going to **Layouts** | **Layout Pages** | **.**
    3. Add a new field for Customer Groups.
        
        ![Add a customer group field to a new customer profile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_apply_customer_grps_to_promotions.png)
    4. (Optional) To prepopulate the Customer Group field after a customer search, in the Default field, add the PS Tag :ps\_c\_customer\_group.
    5. Configure the rest of the fields. For field information, see [New Customer Sign-Up Layout](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_sign_up.htm&language=en_US).
2. Create a promotion for targeted customer groups.
    1. In CMS, create a new promotion by going to Promotions.
    2. Select the type of promotion (e.g., Amount off, Percentage off).
    3. Under Basic Promotion Information, enter the required fields that identify and describe the promotion.
        
        ![Promotion information page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_promotions_info_page.png)
    4. Under Promotion Configuration, configure the promotion discounts.
    5. Go to Customer and create a Customer Group.
        
        You can define any number of groups. The types of groups can be entered manually or imported from an CSV file by clicking the ellipses.
    6. Complete any remaining fields. For field information, see [Creating Promotions](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_create_promotions.htm&language=en_US).
    7. Save the changes.

After a customer group-specific promotion is successfully applied to an order, and the customer completes the checkout process, the customer's group attribute is automatically recorded in the transaction log (TLog) and exports. To access the TLogs, go to the CMS and go to **Orders** | **Successful Orders**.