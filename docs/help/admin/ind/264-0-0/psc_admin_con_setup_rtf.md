---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abbdac84165a306c2c737488b5a1d4953f2a6281d077bf4672c8cbb2aa3cc79e
title: Configure Regulatory Transaction Fees in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_con_setup_rtf.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_con_setup_rtf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19bcb90f403d1c3b536d76f707e9b47c8bb9d954879dbb256ea970d181d0bfb0
description: Set up fees associated with license and permit applications, and with inspections and regulatory code violations.
products:
  - Public Sector
release: "264"
---
# Configure Regulatory Transaction Fees in Public Sector

Set up fees associated with license and permit applications, and with inspections and regulatory code violations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91710e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91710e65 ">To access business license application or individual application records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91710e65 ">Public Sector Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91710e65 ">To access regulatory transaction fee records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91710e65 ">Public Sector Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91710e65 ">To create regulatory transaction fee items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91710e65 ">Public Sector Access</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note To view the Regulatory Transaction Fees related list on application record pages, non-admin users require the Public Sector Access and Industries Visit permission sets. See the knowledge article [Non-admin users can’t access Regulatory Transaction Fee related list](https://help.salesforce.com/s/articleView?id=000396335&type=1&language=en_US).

Line items can include an application fee, additional fee, or inspection fee. When a constituent applies for a license, information such as the authorization category, the authorization type, and establishment size are used to calculate the fee line items.

## Create a Fee for an Application

Create a regulatory transaction fee for a business license or individual application.

1. On the business license application or individual application record page, on the Regulatory Transaction Fees related list, click **New**.
2. Select an account.
3. Specify the status of the fee.
4. Provide comments if you want to explain the context of the fee.
5. Set the date and time from when the transaction fee is applicable.
6. Set the date and time that the fee is due.
7. Save your changes.

## Create Fee Line Items

Break a regulatory transaction fee into multiple line items with individual amounts.

1. On the related list of a business license application or individual application record page, select a regulatory transaction fee.
2. From the Regulatory Transaction Fee Items related list, click **New**.
3. Name your regulatory transaction fee item.
4. Enter the fee amount.
5. Optionally, add comments to describe the fee item.
6. Save your changes.