---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78b8af5205c61e396b33cb10d76c42edb1053bc35bc6f0326c1d4e8341d4ab35
title: Customize the Pricing Action Button by Using Lightning Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_configure_pricing_action_button_using_LWC.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_action_button_using_LWC.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 828ba0d2f1af961ec5b8a50dd5e53891240a791a2937c211b2f9298c859deff8
description: Add the Pricing Calculation standard Lightning component to object record pages to make custom pricing actions available across your org and calculate the price of a product directly from the record page.
products:
  - Revenue Cloud
release: "264"
---
# Customize the Pricing Action Button by Using Lightning Components

Add the Pricing Calculation standard Lightning component to object record pages to make custom pricing actions available across your org and calculate the price of a product directly from the record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56687e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56687e41 ">To customize an Experience Cloud site: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56687e41 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a
                member of the site AND an experience admin, publisher, or builder in that site</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

The Calculate Price button is only for pricing Salesforce objects and doesn't support custom data hydration.

The more complex Quotes and Orders logic, which uses custom hydration for bundles and derived products, requires a custom-built pricing button that can act on persisted (saved) data. Therefore, the standard button should not be considered a replacement for Transaction Management's pricing logic.

1. On any object’s record page, click ![Edit page icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_edit_page_icon.png), and select **Edit Page**.
2. On the Builder page, from the Components panel, drag **Pricing Calculation** to the position where you want it to appear on the Lightning page canvas.
3. Use the Page panel to give your action a name.
4. Select the context definition, the context mapping, and the pricing procedure.
5. Save your changes, and exit Lightning App Builder.
    
    ![Add Pricing Calculation Button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_pricing_action_button_using_LWC.png)