---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a15210ffaec3288765857c687061bd2720c67ee4e1d61112563a25b7f926fc8
title: Future-Dated Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_future_dated_order_amendments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_future_dated_order_amendments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e171eb1e7270236d86925c676b47e1ffb0f8f66213b4746e0e2703360b977199
description: To adjust assets that have scheduled future transactions, such as upsells, downsells, renewals, transfers, swaps, or attribute changes, use the Managed Asset viewer. This process updates assets that have more than one subsequent future-dated change recorded as an asset state period (ASP).
products:
  - Revenue Cloud
release: "264"
---
# Future-Dated Changes

To adjust assets that have scheduled future transactions, such as upsells, downsells, renewals, transfers, swaps, or attribute changes, use the Managed Asset viewer. This process updates assets that have more than one subsequent future-dated change recorded as an asset state period (ASP).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d148561e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148561e71 ">To amend, transfer, or use swaps in orders with future-dated asset state
              periods:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148561e71 ">Initiate Amend user permission or initiateAmendment API access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148561e71 ">To renew and cancel orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148561e71 ">
              <p>Initiate Renew and Initiate Cancel user permissions</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">initiateRenew API and
                initiateCancel API access</p>
            </td>

          </tr>
        </tbody>
      </table>

The transaction system creates a regular amend, renew, or cancel transaction if the transaction has only one ASP or occurs in the last ASP. Changing an asset before a future ASP on a quote or order creates a single quote line item (QLI) or order item (OI) per asset transaction. The create order process resets the ASP timeline to reflect the new transaction through the end of the subscription period.

1. For the account that you want to change, go to the Assets tab and open the Managed Assets viewer.
2. Select the assets and click **Amend**, **Renew**, or **Cancel**.
3. Enter the date for the change to take effect.
    
    You can select a date before the start date of an existing future ASP.
4. Click **Create Order**, and then click **Create Single Order**.
5. Select the new order, activate it, and set the status to complete.

- **[Future-Dated Amendment Types and Results](https://help.salesforce.com/s/articleView?id=ind.qocal_fdo_examples_of_amendment_types_and_results.htm&release=264.0.0&type=5)**  
    Familiarize yourself with the various types of future-dated amendments and their impact on your asset records. Understanding these behaviors ensures that you accurately manage upsells, reductions, and attribute changes within your asset lifecycle.