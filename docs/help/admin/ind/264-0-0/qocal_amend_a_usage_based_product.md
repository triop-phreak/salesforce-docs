---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0384f46182f4c86daa025dfc6502b8e49c26ba8d558e34d199abda68f8747ef
title: Amend a Usage-Based Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_amend_a_usage_based_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_amend_a_usage_based_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3dbd8da0ebd50db7c67392a83ab01ba2b672c4a31322cf90bd05ba5fa6c525a
description: Change the rates, grants, or quantities of an existing asset to reflect new customer agreements.
products:
  - Revenue Cloud
release: "264"
---
# Amend a Usage-Based Product

Change the rates, grants, or quantities of an existing asset to reflect new customer agreements.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Grant negotiations are not supported on existing quotes and orders.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span> where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48216e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48216e77 ">To amend assets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48216e77 ">Amend Assets and Sales Rep permission group</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Before you being to amend a usage-based product, remember the following.

- Existing quotes and orders don’t support grant negotiations.
- Ensure that the amendment date is within the asset's lifecycle.

1. From the App Launcher, find and select **Orders**.
2. Select the order number.
3. Click **Account Name**, and then click **Assets**.
4. Select the asset, and then click **Amend**.
5. Enter the amendment date.
6. If needed, select **Use the amendment start date for the subscription start date**, and click **Submit**.
    
    Submitting the amendment creates the quote line item usage resource grants.
7. From the Quick Actions menu, select **Manage Usage Resources**.
8. Specify the grant quantity and applicable rate.
9. Save your changes.
    
    The system creates an amendment for the quote line item.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

To update an existing subscription for ACME, a cloud storage company, define a grant quantity of 70,000 Revenue Cloud Credits and an applicable rate of $18 USD. After you save, use the amended quote line item to create an order.