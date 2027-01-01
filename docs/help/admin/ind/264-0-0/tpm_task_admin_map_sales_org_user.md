---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e930c28130f5404cb85db6240d065272a311806d9699dc59e121d20314ba17a9
title: Assign a Sales Org to a User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_admin_map_sales_org_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_map_sales_org_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86f9afa8b4f61cbe7d0c7e7b5dcea4fc1194c0a52454d8012c0176fde34e263b
description: Perform these steps to assign a sales org to a user.
products:
  - Consumer Goods
release: "264"
---
# Assign a Sales Org to a User

Perform these steps to assign a sales org to a user.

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
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users.**
2. For the admin user that you want to assign to a sales org, click **Edit**.
3. In the Additional Attributes section, from Sales Organization, select **0001**.
    
    This selection applies only for pairing and can be edited later.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note
    
    If you don’t find the **Sales Organization** field, go to the User Page Layout in the object management settings for users and add the field for User Custom Layout.
4. Save your changes.