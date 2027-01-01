---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 511961a67c19388b9ffc3f2179bab7ce56fb57b945a7fbffb62a207a27f71265
title: Submit a Stop Check Payment Request for Retail Banking Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_submit_stop_check_payment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_submit_stop_check_payment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 020b9c99981654cc17208f5cf1af2953303f31ad2ddd76252b28f15a3ad333eb
description: Your service agents can capture and submit a Stop Check Payment request through the Stop Check Payment Omniscript. A case is then created in Salesforce.
products:
  - Financial Services
release: "264"
---
# Submit a Stop Check Payment Request for Retail Banking Service Process

Your service agents can capture and submit a Stop Check Payment request through the Stop Check Payment Omniscript. A case is then created in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d251147e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d251147e69 ">To set up the Stop Check Payment service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d251147e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. On the customer’s Person Account record page, in action launcher, select the action for raising the stop check payment service request.
2. Select a financial account.
3. Select a check or a range of checks for which the payment is to be stopped.
4. Enter the check and payee details.
5. Select a reason for stop payment.
6. Review the stop check payment details and submit the request.

A case is created in Salesforce for the submitted stop check payment request.