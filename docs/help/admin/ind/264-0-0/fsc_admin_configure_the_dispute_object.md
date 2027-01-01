---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1619121540be59d90ca4f25db53564d44a075759729845bc66b02ae979f544e9
title: Configure the Dispute Object to Associate Financial Accounts with Dispute Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_configure_the_dispute_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_configure_the_dispute_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 206307a07ddcea0e4ba27303429c3ab536239dfd5ec15467e457dcff239673e6
description: Link dispute records to financial accounts by creating a lookup relationship on the Dispute object. Service representatives can then associate disputes with the correct financial account during intake.
products:
  - Financial Services
release: "264"
---
# Configure the Dispute Object to Associate Financial Accounts with Dispute Requests

Link dispute records to financial accounts by creating a lookup relationship on the Dispute object. Service representatives can then associate disputes with the correct financial account during intake.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58092e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58092e69 ">To create or change custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58092e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Perform this task only if you use the Financial Services Cloud managed package. In the standard Financial Services Cloud data model, this lookup relationship is available by default.

1. In Setup, go to **Object Manager**.
2. In the Quick Find box, enter Dispute, and then select **Dispute**.
3. In Fields & Relationships, click **New**.
4. For the field type, select **Lookup Relationship** and click **Next**.
5. Select the Financial Account object that’s associated with the managed package.
6. For Field Label, enter Financial Account and for Field Name, enter FinancialAccount.
7. Click **Next**.
8. Save your changes.