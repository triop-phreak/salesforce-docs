---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e1dec66e2cc00777a3cb8ad746ba1d40dfce52fda8315d138ece1d1564971ed
title: Update Product Registration Lightning App Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_productregistration_lightning_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_productregistration_lightning_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e04c312f4cda82ad0bc16e262abc90c5cddc3e11933de78ce0ac16882e1bc8f0
description: To let your users easily use the Product Registration prebuilt app, add the Product Registration OmniScript to the Product Registration Lightning page.
products:
  - Manufacturing
release: "264"
---
# Update Product Registration Lightning App Page

To let your users easily use the Product Registration prebuilt app, add the Product Registration OmniScript to the Product Registration Lightning page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92383e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92383e63 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92383e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
2. Click **Edit** next to the Product Registration Lightning page.
3. Drag the OmniScript component onto the canvas.
4. In the Properties panel, specify these details.
    
    - Type: ProductRegistration
    - SubType: RegisterAssets
    - Theme: Lightning
    - Display: Display OmniScript on page
    - Button Variant: N/A
    - Language: English
    - Language Direction: Left to Right
    
    ![The Product Registration Lightning Page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/productregistration_lightning_page.png)
5. Save your changes.
6. Activate the page.

#### See Also

- [Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&type=5&language=en_US)