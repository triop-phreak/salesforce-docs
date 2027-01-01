---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8620e9b55eebdfe88924312e44a9005beadf0cbd933a5757eccc14239aad3772
title: Select Custom Fields to Use for Sample Inventory Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_inventory_management_customize_field_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_customize_field_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8974b148c62ec4ea1afc9b3494d2a08ff76cef0c4600724e2d0c6c185a0423c
description: Use field sets to define and manage your custom fields based on your specific business needs. First, create custom fields. Then, add them to field sets to show them in the inventory count assessment types, inventory operation types, product requests, and disbursement windows.
products:
  - Life Sciences
release: "264"
---
# Select Custom Fields to Use for Sample Inventory Management

Use field sets to define and manage your custom fields based on your specific business needs. First, create custom fields. Then, add them to field sets to show them in the inventory count assessment types, inventory operation types, product requests, and disbursement windows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d162043e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162043e66 ">To edit field sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162043e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Sample Inventory Management doesn't provide field sets out of the box. When you create the field sets for Sample Inventory Management, you can add only custom fields.

1. From the object management settings for Inventory Operation, go to Field Sets.
2. To modify the field sets for the Adjustment header, click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/down_icon.png), and click **Edit**.
3. Move the fields that you want to show to the In the Field Set list.
4. Save your changes.
5. Repeat these steps for the Disbursement, Transfer in, Transfer out, Return, and Return to Sender field sets.
6. From the object management settings for Inventory Count Assessment, select the fields for the Ad Hoc, Audited, Initial, and Periodic field sets.
7. From the object management settings for Product Request, and select the fields for the Product Request field set.

#### See Also

- [About Field Sets](https://help.salesforce.com/s/articleView?id=platform.fields_about_field_sets.htm&type=5&language=en_US)