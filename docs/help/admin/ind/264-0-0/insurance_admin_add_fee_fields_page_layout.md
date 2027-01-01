---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f81f0706b8be52552358d82168c240cbf0d4270788382984c92c634e21a55473
title: Add Fee Fields to Quote and Quote Line Item Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_add_fee_fields_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_add_fee_fields_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 359e0f7629d0b45d95a3827b6e91634b816003d147da9e313151a675b5cd87fb
description: Add the Standard Fee Amount and Prorated Fee Amount fields to your Quote and Quote Line Item page layouts for users to view calculated fees.
products:
  - Insurance
release: "264"
---
# Add Fee Fields to Quote and Quote Line Item Page Layouts

Add the Standard Fee Amount and Prorated Fee Amount fields to your Quote and Quote Line Item page layouts for users to view calculated fees.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113461e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113461e69 ">To edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113461e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for quote, go to **Page Layouts**.
2. Select the page layout that you want to update.
3. Drag **Standard Fee Amount** and **Prorated Fee Amount** from the field palette into the desired section on the layout.
4. Save the layout.
5. Repeat these steps for the **Quote Line Item** object.