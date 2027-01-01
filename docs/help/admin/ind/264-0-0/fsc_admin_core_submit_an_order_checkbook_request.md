---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 206911ed7e0f2a45a2f94fdc967b572468d38cdfb65bee9bbaf713ec810baa89
title: Submit an Order Checkbook Request for Retail Banking Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_submit_an_order_checkbook_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_submit_an_order_checkbook_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f1cc2c28f062e0a736f35fbdae2a008ad9b0b301b286823c224189a26105f38
description: Your service agents can capture and submit an Order Checkbook request through the Order Checkbook Omniscript. A case is then created in Salesforce.
products:
  - Financial Services
release: "264"
---
# Submit an Order Checkbook Request for Retail Banking Service Process

Your service agents can capture and submit an Order Checkbook request through the Order Checkbook Omniscript. A case is then created in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88236e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88236e69 ">To set up the Order Checkbook service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88236e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. On the customer’s Person Account record page, in action launcher, select the action for raising a new checkbook service request.
2. Select a financial account.
3. Enter the number of check leaves, select a shipping preference and a shipping address.
4. Review the check book order details and submit the request.

A case is created in Salesforce for the submitted new checkbook request.