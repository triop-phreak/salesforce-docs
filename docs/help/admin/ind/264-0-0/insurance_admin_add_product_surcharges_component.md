---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 408ce8c483ccc1603562580bbda5810e768210e3d9177e55fa0aa67c94cc60d8
title: Add the Product Surcharges Component to the Product Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_add_product_surcharges_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_add_product_surcharges_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d454b549effbc5512ff273d62f8eb8fd2589da512cd9b0272465a89852b8d4ad
description: Use Lightning App Builder to add the Product Surcharges Lightning Web Component to the product record page.
products:
  - Insurance
release: "264"
---
# Add the Product Surcharges Component to the Product Record Page

Use Lightning App Builder to add the Product Surcharges Lightning Web Component to the product record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100587e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100587e69 ">To add the Product Surcharges component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100587e69 ">Digital Insurance Product Administration</td>

          </tr>
        </tbody>
      </table>

1. Create a record page for the Product object, or edit or clone an existing page.
    
    See [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&language=en_US&type=5).
2. On the page canvas, select the Tabs component and, in the Tabs properties panel, click **Add Tab**.
3. Click the newly added tab, and in the Tab Label dropdown list, select **Custom**.
4. In Custom Label, enter Product Surcharge, and then click Done.
5. Select the Product Surcharge tab on the page canvas and drag Product Surcharges from the Components list to the tab.
6. Save your changes and activate the page.