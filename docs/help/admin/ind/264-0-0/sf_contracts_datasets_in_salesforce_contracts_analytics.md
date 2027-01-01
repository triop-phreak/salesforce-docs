---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b78a516b68b2dfa2c907c5c078c2b57612f121b838328f2cdc86c6bb59969fd6
title: Datasets in Salesforce Contracts Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_datasets_in_salesforce_contracts_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_datasets_in_salesforce_contracts_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a63ba17270dec2e152e578cf4d9ee26ca090174841863325afbab6f5e522b0f9
description: When you create Salesforce Contracts Analytics, CRM Analytics imports your Salesforce data into the app datasets based on your selections. The datasets drive the app’s dashboards and lenses.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Datasets in Salesforce Contracts Analytics

When you create Salesforce Contracts Analytics, CRM Analytics imports your Salesforce data into the app datasets based on your selections. The datasets drive the app’s dashboards and lenses.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:15%">
        <col style="width:15%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:15%">
        <col style="width:15%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75173e45">DATASET NAME</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75173e48">CONTENTS</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75173e51">SOURCE</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75173e54">USED BY</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75173e57">SECURITY PREDICATE</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75173e61">SPECIAL REQUIREMENTS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="DATASET NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e45 ">CLM Contract</td>

          <td data-label="CONTENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e48 ">All Contract records</td>

          <td data-label="SOURCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e51 ">Contract Object</td>

          <td data-label="USED BY" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e54 ">
            <p>Sales Operation</p>
            <p>Contract Admin</p>
            <p>B2B Sales Home Embedded</p>
            <p>Records That Need My Attention</p>
            <p style="margin-bottom:0;">Records That Need My Attention Sales</p>
          </td>

          <td data-label="SECURITY PREDICATE" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e57 ">Not applicable</td>

          <td data-label="SPECIAL REQUIREMENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e61 ">Not applicable</td>

        </tr>
        <tr class="">
          <td data-label="DATASET NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e45 ">CLM Contract History</td>

          <td data-label="CONTENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e48 ">Contract History records with status change </td>

          <td data-label="SOURCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e51 ">Contract History Object</td>

          <td data-label="USED BY" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e54 ">
            <p>Contract Admin</p>
            <p style="margin-bottom:0;">Contract Stage Insights</p>
          </td>

          <td data-label="SECURITY PREDICATE" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e57 ">Not applicable</td>

          <td data-label="SPECIAL REQUIREMENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e61 ">Not applicable</td>

        </tr>
        <tr class="">
          <td data-label="DATASET NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e45 ">CLM Document Clause</td>

          <td data-label="CONTENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e48 ">All Document Clause records</td>

          <td data-label="SOURCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e51 ">Document Clause Object</td>

          <td data-label="USED BY" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e54 ">Records That Need My Attention</td>

          <td data-label="SECURITY PREDICATE" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e57 ">Not applicable</td>

          <td data-label="SPECIAL REQUIREMENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e61 ">Not applicable</td>

        </tr>
        <tr class="">
          <td data-label="DATASET NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e45 ">CLM Sales Contract Line</td>

          <td data-label="CONTENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e48 ">All Sales Contract Line records</td>

          <td data-label="SOURCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e51 ">Sales Contract Line Object</td>

          <td data-label="USED BY" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e54 ">
            <p>Sales Operation</p>
            <p>Contract Admin</p>
            <p>B2B Sales Home Embedded</p>
            <p>Contract Account Embedded</p>
            <p>Contract Quote Embedded</p>
            <p style="margin-bottom:0;">Contract Line Items Embedded</p>
          </td>

          <td data-label="SECURITY PREDICATE" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e57 ">Not applicable</td>

          <td data-label="SPECIAL REQUIREMENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e61 ">Not applicable</td>

        </tr>
        <tr class="">
          <td data-label="DATASET NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e45 ">CLM Document Template</td>

          <td data-label="CONTENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e48 ">All Document Template records</td>

          <td data-label="SOURCE" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e51 ">Document Template Object</td>

          <td data-label="USED BY" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e54 ">Records That Need My Attention</td>

          <td data-label="SECURITY PREDICATE" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e57 ">Not applicable</td>

          <td data-label="SPECIAL REQUIREMENTS" class="slds-cell-wrap" style="vertical-align:top;" headers="d75173e61 ">Not applicable</td>

        </tr>
      </tbody>
    </table>