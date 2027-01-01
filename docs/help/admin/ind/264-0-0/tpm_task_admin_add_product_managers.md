---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1ae3bcfaf003fda8aa2af1c50d958470f3a95ae116b00fd26313b20f4cf828a
title: Assign a Product Manager to a Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_admin_add_product_managers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_add_product_managers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a82ed99713e888cab202e7c833e5b18603362a92865b4d635156a36cb6986dd
description: A product manager can plan and run promotions for their accounts and products. When filtering products on the trade calendar, a product manager sees only the products and customers that are assigned to them.
products:
  - Consumer Goods
release: "264"
---
# Assign a Product Manager to a Product

A product manager can plan and run promotions for their accounts and products. When filtering products on the trade calendar, a product manager sees only the products and customers that are assigned to them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99910e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99910e64 ">To add a product manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99910e64 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Newly created and activated product managers can't see their assigned categories in the Manage Products filter for existing promotions or promotions created through copy, push, or derive processes.

1. From the App Launcher, find and select **Product**, and then select a product.
2. In the Product Managers related list, click **New**.
3. Select the record type, and click **Next**.
4. If you selected User, select a user. If you selected User Group, select a user group.
    
    You can assign a product manager to only a product, or a product and account. For example, you can make Planner A the product manager for beverages for Store A but not the product manager for snacks for the same customer. You can also make Planner B the product manager for snacks for both Store A and Store B.
5. Select a customer.
    
    You can assign a product manager for either one customer or for all customers. To make a user or user group the product manager of the product category for all customers in the sales organization, don’t enter a customer. For example, if you define a user as the product manager for beverages and leave the Customer field blank, the user is the product manager for beverages for all customers in the sales organization.
6. Enter the product manager’s level of access.
7. Save your changes.
8. In the Product Managers related list, click **Activate**.
9. From the App Launcher, find and select **SF Data Sync**.
10. Select **Product**, **Product Hierarchy**, and **Product Manager** and then click **Sync**.