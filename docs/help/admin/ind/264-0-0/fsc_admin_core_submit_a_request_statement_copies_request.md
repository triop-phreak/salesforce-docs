---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f884de97918a65616d89970fa99aed12427e9504cbe8448bce7f344ac07928b
title: Submit a Request Statement Copies Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_submit_a_request_statement_copies_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_submit_a_request_statement_copies_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf19b80116f4865eab758b1f25a27b15a1270f6f0e1a62db7b6550c3963b7f7a
description: Your service agents can capture and submit a Request Statement Copies request through the Request Statement Copies Omniscript. A case is then created in Salesforce.
products:
  - Financial Services
release: "264"
---
# Submit a Request Statement Copies Request

Your service agents can capture and submit a Request Statement Copies request through the Request Statement Copies Omniscript. A case is then created in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84058e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84058e69 ">To set up the Request Statement Copies service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84058e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. On the customer’s Person Account record page, in action launcher, select the action for requesting statement copies.
2. Select a financial account.
3. Select the duration for which the statement copy is needed.
4. Select the mode of delivery to send the statement copy.
5. If you’ve selected the mode of delivery as post, select a shipping method and a shipping address.
6. Review the details of the statement copy request and submit the request.

A case is created in Salesforce for the submitted statement copies request.