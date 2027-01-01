---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 936b3484298798fab7bc219ef54660c5fe9388df7ec7fcafa97c3da59f0f52f1
title: Submit a Report and Replace Cards Request for Retail Banking Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_submit_report_and_replace_cards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_submit_report_and_replace_cards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84a4c68fdcc2755c4bd459ad6d1446786e3eafb625072e274747201ed2f6d778
description: Your service agents can capture and submit a Report and Replace Cards request through the Report and Replace Cards Omniscript. A case is then created in Salesforce.
products:
  - Financial Services
release: "264"
---
# Submit a Report and Replace Cards Request for Retail Banking Service Process

Your service agents can capture and submit a Report and Replace Cards request through the Report and Replace Cards Omniscript. A case is then created in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d265565e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d265565e69 ">To set up the Report and Replace Cards service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d265565e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. On the customer’s Person Account record page, in action launcher, select the action to raise a report and replace cards service request.
2. Select the active debit or credit card to be blocked.
3. Enter the reason for blocking the card.
4. If you want to order a replacement for the blocked card, select the "Yes" option, and then choose the card to be replaced.
5. Select a shipping preference and a shipping address to send the replacement card.
6. Review the card details and the reason for blocking the card, and then submit the request.

A case is created in Salesforce for the submitted block card request.