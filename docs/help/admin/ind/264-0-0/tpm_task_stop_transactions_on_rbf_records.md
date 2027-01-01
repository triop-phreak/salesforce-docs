---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb76b114fe590530e4741c2704846d1dcc44be9c57f1dd38313dc8b82bd5b352
title: Stop Transactions on Rate-Based Funding Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_stop_transactions_on_rbf_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_stop_transactions_on_rbf_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5e2b37259b84e12354adf3368feb1e211cd8b41599b497ae92701e4151c366a
description: You can stop transactions for a rate-based fund if the RBF is active and approved.
products:
  - Consumer Goods
release: "264"
---
# Stop Transactions on Rate-Based Funding Records

You can stop transactions for a rate-based fund if the RBF is active and approved.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99381e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99381e66 ">To stop transactions for a rate-based fund:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99381e66 ">CGCloud Key Account Manager</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Rate-based Fundings**.
2. Select the RBF record.
3. Click **Stop Transacting**.
    
    The button is visible only if the RBF record is active and approved.
4. Select a new validity date that isn’t earlier than the current date or after the original validity to date.
5. Save your changes.