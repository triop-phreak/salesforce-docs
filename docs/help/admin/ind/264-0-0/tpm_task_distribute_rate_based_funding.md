---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af8a123276d37daeb6f1f5d9d1ec2caced675e4b1ad8d28e588714d2b090f77e
title: Distribute a Rate-Based Fund
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_distribute_rate_based_funding.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_distribute_rate_based_funding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c788c5077184fa7ba089eb12784fb2a03a8389846375d49f5c75742f3f541a1d
description: Distribute a rate-based fund from the top of a customer hierarchy to create matching funds and copy rates to every account beneath it, instead of creating one RBF per customer.
products:
  - Consumer Goods
release: "264"
---
# Distribute a Rate-Based Fund

Distribute a rate-based fund from the top of a customer hierarchy to create matching funds and copy rates to every account beneath it, instead of creating one RBF per customer.

### Required Editions

You can distribute a rate-based fund (RBF) from the highest-level of a customer hierarchy to all the other levels in the hierarchy. When the RBF is distributed, the system creates RBFs for all accounts in the customer hierarchy.

The rates defined at higher nodes are copied to the child nodes. Distribution of RBF reduces maintenance efforts because you can create one RBF for each customer and make it applicable to all other customers in the same hierarchy.

For example, create a rate-based fund for NTO HQ and distribute the RBF to child nodes such as NTO Atlanta and NTO Detroit. Any changes made in the parent RBF after distribution, such as rates and time frame, are copied to the child RBF when the distribution process is initiated.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30648e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30648e75 ">To distribute an RBF fund:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30648e75 ">CGCloud Finance Manager or TPM Finance Manager</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Rate-based Fundings**.
2. Click a rate-based fund record to distribute.
3. Click **Distribute**.
4. On the RBF Distribution page, click **Distribute**.
    
    A message indicates that the batch process has started. After the batch process ends, you receive an email and child records are created. Each child record has the parent RBF as the RBF from which the distribution was triggered.

Allocate and send the distributed RBF record and its corresponding child records through the approval process like any other RBF in the system.