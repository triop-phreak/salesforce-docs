---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66305a6dc25de99a68454b0846b005c3f618040e44f0c3882fb844c1246fa243
title: Installed Metadata and Sample Data Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_installed_metadata_solution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_installed_metadata_solution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbd52d7f1a89b81d6098d5bd0f6ae323780dc69afd5410b58efeb71d733c6747
description: Learn about the metadata components and sample data records installed as part of the Transaction Dispute Management Solution. Use this information to audit, validate, or troubleshoot your installation.
products:
  - Financial Services
release: "264"
---
# Installed Metadata and Sample Data Components

Learn about the metadata components and sample data records installed as part of the Transaction Dispute Management Solution. Use this information to audit, validate, or troubleshoot your installation.

## Metadata Components

Transaction Dispute Management Solution installs these metadata components to facilitate orchestration, integration, and user interface for the dispute management lifecycle.

   
| METDADATA TYPE | COMPONENET NAME | COUNT | Description |
| --- | --- | --- | --- |
| Assessment Questions | Assessment Questions (Object) | 146 | Dynamic questions for gathering dispute details across card, consumer, error, and fraud categories. |
| Custom Fields | FinancialAccountTransaction Fields | 2 | Includes AcquirerReferenceNumber\_\_c and CardAcceptorName\_\_c for merchant tracking. |
| Decision Matrix | Determine\_Enrichment\_Provider | 1 | Logic to select enrichment providers, such as Visa or Ethoca based on card networks. |
| Expression Set | Identify\_Enrichment\_Provider | 1 | Business logic for identifying transaction enrichment providers. |
| External Credentials | Consumer\_Clarity, VisaRTSI | 2 | Secure authentication for Ethoca and Visa real-time services. |
| Integration Definitions | Visa and Mastercard API Integrations | 59 | API set for dispute filing, chargebacks, pre-arbitration, and arbitration. |
| Named Credentials | FSC\_VisaSI and FSC\_VisaTI | 4 | Endpoints for Visa Settlement, Transaction interfaces, and general integrations. |
| Integration Procedures | PrefillAssessment Procedures | 2 | Logic to prefill questionnaires with existing transaction and dispute data. |
| Omniscripts | Transaction Dispute Management UI | 3 | Guided interfaces for dynamic assessment and main dispute management. |
| Standard Value Sets | Dispute and Transaction Picklists | 4 | Picklist values for statuses, transaction types, and reason codes. |
| Stage Assignments | Visa and Mastercard Assignments | 2 | Maps dispute fulfillment stages to specific dispute item records. |
| Stage Definitions | Dispute Fulfillment Workflows | 2 | Orchestration for Mastercom and Visa dispute lifecycle workflows. |

## Sample Data of Transaction Dispute Management Solution

Transaction Dispute Management Solution also includes sample data for you to explore the features and quickly get started.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75100e266">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75100e269">RECORD COUNT</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75100e272">KEY SAMPLE DATA DETAILS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d75100e266 ">Accounts</td>

            <td data-label="RECORD COUNT" class="slds-cell-wrap" style="vertical-align:top;" headers="d75100e269 ">5</td>

            <td data-label="KEY SAMPLE DATA DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d75100e272 ">
              <p>Olivia Martinez, James Whitfield, Sophia Nakamura, Pinnacle Retail Inc., and Meridian
                Healthcare LLC. </p>
              <p style="margin-bottom:0;">To view this data, from the App Launcher, find and select
                <strong class="uicontrol">Accounts</strong>, and then click a record to view its details.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d75100e266 ">Financial Accounts</td>

            <td data-label="RECORD COUNT" class="slds-cell-wrap" style="vertical-align:top;" headers="d75100e269 ">5</td>

            <td data-label="KEY SAMPLE DATA DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d75100e272 ">
              <p>Olivia Premier Savings, James Everyday Checking, Pinnacle Business Checking, Sophia
                Visa Signature, and Meridian Investment Portfolio. </p>
              <p style="margin-bottom:0;">To view this data, from the App
                Launcher, find and select <strong class="uicontrol">Financial Accounts</strong>, and then click a
                record to view its details.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d75100e266 ">Financial Account Parties</td>

            <td data-label="RECORD COUNT" class="slds-cell-wrap" style="vertical-align:top;" headers="d75100e269 ">5</td>

            <td data-label="KEY SAMPLE DATA DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d75100e272 ">
              <p>Junction records linking Olivia Martinez, James Whitfield, Pinnacle Retail Inc.,
                Sophia Nakamura, and Meridian Healthcare LLC to their respective financial accounts with the
                Owner role. </p>
              <p style="margin-bottom:0;">To view this data, from the App Launcher, find and select
                <strong class="uicontrol">Financial Account Parties</strong>, and then click a record to view its
                details.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d75100e266 ">Financial Account Transactions</td>

            <td data-label="RECORD COUNT" class="slds-cell-wrap" style="vertical-align:top;" headers="d75100e269 ">5</td>

            <td data-label="KEY SAMPLE DATA DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d75100e272 ">
              <p>Payroll Direct Deposit (Olivia Premier Savings), Whole Foods Market purchase (James
                Everyday Checking), Quarterly Vendor Payment to Acme Supplies (Pinnacle Business Checking),
                Apple Store purchase (Sophia Visa Signature), and Q1 Dividend Distribution (Meridian
                Investment Portfolio).</p>
              <p style="margin-bottom:0;">To view this data, from the App Launcher, find and select
                <strong class="uicontrol">Financial Account Transactions</strong>, and then click a record to view its
                details.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d75100e266 ">Dispute Reason Codes</td>

            <td data-label="RECORD COUNT" class="slds-cell-wrap" style="vertical-align:top;" headers="d75100e269 ">61</td>

            <td data-label="KEY SAMPLE DATA DETAILS" class="slds-cell-wrap" style="vertical-align:top;" headers="d75100e272 ">
              <p>Pre-configured Visa and Mastercard dispute reason codes covering Fraud, Authorization,
                Processing Error, Consumer Disputes, Point-of-Interaction Error, and Cardholder Dispute
                categories.</p>
              <p style="margin-bottom:0;">To view this data, from the App Launcher, find and select <strong class="uicontrol">Dispute
                  Reason Codes</strong>, and then click a record to view its details.</p>
            </td>

          </tr>
        </tbody>
      </table>