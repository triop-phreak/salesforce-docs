---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d05c46f30cb0eddb5a5a5946eefa13f4b61d9b508990070dbe35f401ab681f00
title: Create a Custom Field on Product2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_create_custom_field_product2.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_create_custom_field_product2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29e7d593b2e10cf1250867ca2815d22aec4a863f93466ee0853867e4bf3e5eb5
description: To store the Base64-encoded image string on the Product2 object, create a custom field.
products:
  - Life Sciences
release: "264"
---
# Create a Custom Field on Product2

To store the Base64-encoded image string on the Product2 object, create a custom field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80910e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80910e66 ">To create a custom field on Product2:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80910e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, select **Object Manager**.
2. Select **Product2**.
3. Click **Fields & Relationships**, and then click **New**.
4. Select the data type as **Long Text Area**, and then click **Next**.
5. Enter a field label.
    
    For example, Image Base64.
6. For length, enter 131072.
7. For Visible Lines, enter 5.
8. Click **Next**.
9. Enable field-level security as needed.
10. Save your changes.
11. Add the field as the product image field for mobile.
    1. From the App Launcher, select **Admin Console**.
    2. Select **Products**.
    3. Select **Product Configuration**.
    4. From Product2 Field Name, select the field you created.
    5. Save your changes.