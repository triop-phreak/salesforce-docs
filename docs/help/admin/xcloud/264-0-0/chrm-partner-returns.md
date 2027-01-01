---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a59c8a4ddeb66fc0e68042a9678e7ede056a167aee6727545e4e51bee988b6b9
title: Process Partner Returns Using Return Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm-partner-returns.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm-partner-returns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e14fe095e19f60118c009cb22a3b2d2581507aeb19c88f5564bcaba948317ab
description: Process partner return transactions using the Create Partner Unsold Inventory Records and Create Partner Unsold Inventory Records Based on Eligible Programs data processing engine (DPE) definitions. These DPEs automate the adjustment of partner unsold inventory by debiting inventory quantities when a partner return is recorded. This integration reduces manual effort, ensures accurate channel inventory levels, and improves reconciliation between transaction journals and Partner Unsold Inventory (PUI) records.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Process Partner Returns Using Return Transactions

Process partner return transactions using the Create Partner Unsold Inventory Records and Create Partner Unsold Inventory Records Based on Eligible Programs data processing engine (DPE) definitions. These DPEs automate the adjustment of partner unsold inventory by debiting inventory quantities when a partner return is recorded. This integration reduces manual effort, ensures accurate channel inventory levels, and improves reconciliation between transaction journals and Partner Unsold Inventory (PUI) records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions with the Channel Revenue Management add on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26794e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26794e65 ">To adjust channel inventory by using partner return data</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26794e65 ">Channel Partner Inventory Tracking Admin permission set</td>

          </tr>
        </tbody>
      </table>

Here are the high-level steps in the DPE templates:

1. The DPE captures inventory returns submitted by partners. It processes Transaction Journals of type Partner Return Document to reflect the inventory movement from partner to manufacturer.
2. Each Partner Return Transaction Journal includes a reference to the original sales document. The DPE uses this reference to locate the corresponding Partner Unsold Inventory (PUI) record and apply a debit for the returned quantity.
3. The DPE identifies any unprocessed or partially processed quantities from valid Transaction Journals to ensure accurate reconciliation.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_example.png)

Example A partner submits a return transaction for a quantity of 10, referencing the original sale document SJ1234. The DPE locates matching Partner Unsold Inventory records and validates that the returned quantity is within the available inventory limits. Upon successful validation, it debits 10 units from the inventory, updates the relevant PUI record, and creates a ledger entry to reflect the adjustment. The return Transaction Journal is then marked as Processed.

If the return quantity exceeds the available inventory or no matching record is found, the DPE logs an error message and updates the Transaction Journal status accordingly.

When creating a Transaction Journal (TJ), if a related journal is specified, the DPE doesn't check for account, product, or price. To ensure these are checked, use validation rules on Transaction Journals.

#### See Also

- [Validation Rules](https://help.salesforce.com/s/articleView?id=platform.fields_about_field_validation.htm&language=en_US&type=5)