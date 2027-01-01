---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d925cba827451b25c2de792ac5d5f7618388a1e3d20566bb0daa93a3149b625
title: Add a New Contract Button
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_create_contracts_from_a_quote_or_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_create_contracts_from_a_quote_or_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b44cfca969fea5c2f3b358ef565ead34b9a86905ca7bedafcb045ce2fc397264
description: Help your sales reps create contracts directly from finalized records by using the New Contract button on the Quote or Order pages. This configuration streamlines the sales process by automatically copying essential details, such as the account name and start date, from the source record to the New Contract.
products:
  - Revenue Cloud
release: "264"
---
# Add a New Contract Button

Help your sales reps create contracts directly from finalized records by using the New Contract button on the Quote or Order pages. This configuration streamlines the sales process by automatically copying essential details, such as the account name and start date, from the source record to the New Contract.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d126352e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126352e69 ">To customize page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126352e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Review your order status before attempting to create a contract. You link contracts only to draft orders. You can’t create a contract for an activated order.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note The **New Contract** button and the **Create Contract** button serve different purposes. The **New Contract** button creates a contract that inherits details from the source record. The **Create Contract** button is the standard Salesforce action that creates a basic contract without inheriting transaction details. To create contracts with Revenue Cloud data, use the **New Contract** button.

1. In Setup, select **Object Manager**.
2. Search for and select **Quote** or **Order**.
3. Go to Page Layouts.
4. Either create a page layout or select the page layout to modify.
5. In the Quote Layout or Order Layout section, select **Buttons**.
6. Select and drag **New Contract** from the palette to the Salesforce Mobile and Lightning Experience Actions section.
7. Save your changes.
    
    Contracts created by using the New Contract button have the Revenue Cloud application usage tag assigned by default.

#### See Also

- [Customize Standard and Custom Buttons on Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customizing_detail_page_buttons.htm&type=5&language=en_US)