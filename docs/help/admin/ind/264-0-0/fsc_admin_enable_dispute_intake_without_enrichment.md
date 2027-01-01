---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9ae2e29dac8a13e0f85fafcc364e448f3ce88fda59f67fd850d53ee4b53c758
title: Configure Dispute Intake without Transaction Enrichment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_enable_dispute_intake_without_enrichment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_dispute_intake_without_enrichment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 549aee89cf47feb50e3e9cf5a998bbd63bac4d806d28c9e6777ed0dae1460bf8
description: Transaction Enrichment is an optional feature in Transaction Dispute Management. If you don’t want to enrich the financial transactions with merchant information, deactivate the enrichment-related components in the dispute intake OmniScript.
products:
  - Financial Services
release: "264"
---
# Configure Dispute Intake without Transaction Enrichment

Transaction Enrichment is an optional feature in Transaction Dispute Management. If you don’t want to enrich the financial transactions with merchant information, deactivate the enrichment-related components in the dispute intake OmniScript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127465e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127465e69 ">To update an OmniScript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127465e69 ">OmniStudio Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **OmniStudio**.
2. In the OmniStudio app, from the navigation bar, select **OmniScripts**.
3. Select the FSC/TransactionDisputeManagement OmniScript and open version 1 of the OmniScript.
4. Create a version of the OmniScript.
5. In the new version of the OmniScript, locate and select the **FSCTransactionDisputeManagement\_TransactionsEnrichment** integration procedure component.
6. In the component’s properties, click the **Active** toggle button to deactivate the component.
7. Similarly, locate each of these components in the OmniScript and deactivate them.
    
     
    | COMPONENT NAME | COMPONENT TYPE |
    | --- | --- |
    | SegregateTransactions | Remote Action |
    | CallConsumerClarityEnrichmentApi | Integration Procedure |
8. Activate the OmniScript.