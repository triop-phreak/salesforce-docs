---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e0e3593516deaf6c81d56f9c95eeef6e3c2f6b4479d9972854d73e209611e75
title: Insurance Create/Update Policy Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insurance_create_update_policy_permission_set_592472.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_create_update_policy_permission_set_592472.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e08c123b9d7342d964979fd34d41c3510e166fd97dad454df2d90ee5a7e7c7b
description: Give your agents access to just what they need to create and update insurance policies.
products:
  - Insurance
release: "264"
---
# Insurance Create/Update Policy Permission Set

Give your agents access to just what they need to create and update insurance policies.

## Access Provided by the Insurance Create/Update Policy Permission Set

This permission set is delivered in the Insurance Industries Extension managed package and provides Read access to the following objects:

- Accounts
- Attribute Assignments
- Compiled Attribute Overrides
- Contacts
- Opportunities
- Price Books
- Producer Commissions
- Producers
- Product Child Items
- Production Codes
- Product Requirements
- Products
- Production Taxes and Fees
- Quotes
- Taxes and Fees
- Vlocity Actions
- Vlocity Attribute Categories
- Vlocity Attributes
- Vlocity State Models
- Vlocity State Model Versions
- Vlocity States
- Vlocity State Transitions
- Vlocity State Transition Rules

This permission set provides Read and Create access to the following object:

- Customer Properties

This permission set provides Read, Edit, and Create access to the following objects:

- Insurance Policies
- Insurance Policy Assets
- Insurance Policy Coverages
- Insurance Policy Member Assets
- Insurance Policy Participants
- Insurance Policy Surcharges
- Insurance Policy Terms
- Insurance Policy Transactions

The Insurance Create/Update Policy permission set also provide Read, Edit, Create, and Delete access to these objects:

- Insurance Policy Payment Schedule
- Insurance Policy Revenue Schedule

Additionally, this permission set grants access to certain fields on some of the objects listed above.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d186397e279">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d186397e285">
              <p style="margin-bottom:0;">Field</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d186397e291">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="15" style="vertical-align:top;" headers="d186397e279 ">
              <p style="margin-bottom:0;">Attribute Assignments</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Assigned to Object Id</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Attribute</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Attribute Category Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Attribute Code</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Attribute Display Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Attribute Filterable</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Attribute Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Rate Band Tier</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Rating</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Rating Attributes Use</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Rating Input Mapping</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Rating Output Mapping</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Valid Values Data</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Value</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Value Data Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d186397e279 ">
              <p style="margin-bottom:0;">Compiled Attribute Overrides</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Attribute Default Values</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Attribute Metadata</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Attribute Rules</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">JSONAttribute</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Product Child Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="36" style="text-align:left;vertical-align:top;" headers="d186397e279 ">
              <p style="margin-bottom:0;">Insurance Policies</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Attribute Selected Values</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Effective Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Expiration Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Gross Written Premium</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Monthly Premium</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Original Effective Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Original Expiration Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Original Policy </p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Paid To Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Parent Policy</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Policy Description</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Policy Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Policy Term</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Premium Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Premium Calculation Method (PremiumCalculationMethod)</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Premium Frequency</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Premium Payment Type (PremiumPaymentType)</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Previous Premium</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Prior Policy</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Product Code</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Source Quote</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Standard Fee</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Standard Premium</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Standard Tax</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Sum Insured</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Taxes and Surcharges</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Term Fee</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Term Premium</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Term Tax</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Total Commission Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Total Fee Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Total Standard Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Total Tax Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Universal Policy Number</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="18" style="text-align:left;vertical-align:top;" headers="d186397e279 ">
              <p style="margin-bottom:0;">Insurance Policy Assets</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Asset Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Attribute Selected Values</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Customer Property</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Parent Product Id</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Primary Policy Participant</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Product Child Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Product Code</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Product Record Type Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Standard Fee</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Standard Premium</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Standard Tax</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Term Fee</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Term Premium</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Term Tax</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Total Standard Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Total Tax and Fee Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Total Term Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="31" style="text-align:left;vertical-align:top;" headers="d186397e279 ">
              <p style="margin-bottom:0;">Insurance Policy Coverages</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Attribute Selected Values</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Coverage Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Deductible Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Description</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Discount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Effective Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Expiration Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Fee Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Insurance Policy Asset</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Insured Party</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Limit Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Limit Percentage</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Limit Range</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Premium Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Product Child Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Product Code</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Prorated Fee Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Prorated Premium Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Prorated Tax Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Standard Fee</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Standard Premium</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Standard Tax</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Tax Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Term Fee</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Term Premium</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Term Tax</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Total Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Total Prorated Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Total Standard Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Total Tax and Fee Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d186397e279 ">
              <p style="margin-bottom:0;">Insurance Policy Member Assets</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Attribute Selected Values</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Insurance Policy</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="24" style="text-align:left;vertical-align:top;" headers="d186397e279 ">
              <p style="margin-bottom:0;">Insurance Policy Participants</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Active Participant</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Attribute Selected Values</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Beneficiary Share Percentage</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Effective Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Expiration Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Lookup Key</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Parent Product Id</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Participant Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Policy Holder</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Primary Participant Contact</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Product Child Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Product Code</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Product Record Type Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Relationship to Insured</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Standard Fee</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Standard Premium</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Standard Tax</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Term Fee</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Term Premium</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Term Tax</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Total Standard Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Total Tax and Fee Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Total Term Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="6" style="text-align:left;vertical-align:top;" headers="d186397e279 ">
              <p style="margin-bottom:0;">Insurance Policy Payment Schedule</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Fee Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Insurance Policy Transaction</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Is Paid</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Premium Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Tax Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">Total Amount</td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">Read</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="4" style="text-align:left;vertical-align:top;" headers="d186397e279 ">
              <p style="margin-bottom:0;">Insurance Policy Revenue Schedule</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Insurance Policy Transaction</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Revenue Earned in Period</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Total Earned Revenue</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Total Unearned Revenue</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="10" style="text-align:left;vertical-align:top;" headers="d186397e279 ">
              <p style="margin-bottom:0;">Insurance Policy Surcharges</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Adjustment Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Insurance Policy Asset</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Insurance Policy Coverage</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Insurance Policy Participant</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Insurance Policy Transaction</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Refundable</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Surcharge Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Surcharge Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Tax/Fee Id</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Tax/Fee Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="19" style="vertical-align:top;" headers="d186397e279 ">
              <p style="margin-bottom:0;">Insurance Policy Terms</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Applicable Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Attribute</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Attribute Class</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Attribute Code</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Attribute Scope</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Benefit Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Claim Line Item Claimed Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Duration Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Effective Year</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Initial Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Initial Value</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Insurance Policy Coverage</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Insured Party</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Insured Policy Asset</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Is Active</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Original Policy</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Payment Attempted</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Reference Policy Number</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Reserve Adjustment Attempted</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="10" style="text-align:left;vertical-align:top;" headers="d186397e279 ">
              <p style="margin-bottom:0;">Insurance Policy Transactions</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Insurance Policy Version</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Parent Transaction</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Total Transaction Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Transaction Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Transaction Effective Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Transaction Fee</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Transaction Number</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Transaction Posted Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Transaction Tax</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="58" style="vertical-align:top;" headers="d186397e279 ">
              <p style="margin-bottom:0;">Products</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Approved By</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Approved On</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Attribute Default Values</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Attribute Metadata</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Attribute Rules</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Availability</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Carrier</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Class</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Configurable</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Custom Attribute Process</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Data Raptor Bundle Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Default Image</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Display URL</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Effective Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Eligibility Criteria</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">End Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">End of Life Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Enrollment Status</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">External Data Source</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">External Id</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Formulary</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Global Key</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Image</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Instance Key Formula</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">JSONAttribute</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Last Publish Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Lifecycle Status</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Line of Business</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Market Segment</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Orderable</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Parent Class</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Parent Class Code</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Pricing Formula</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Pricing Source Mapping</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Product Code</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Product Description</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Product Family</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Product Spec</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Provider Network</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Rate Band</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Rating Procedure Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Rating Procedure Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Recommended</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Record Type Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Replacement Product</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Reserve Processing Mode</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Selling End Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Selling Start Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Specification Sub Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Specification Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Standard Premium</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Sub Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Term</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Tier</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Total Insured Formula</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Track As Agreement</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="16" style="vertical-align:top;" headers="d186397e279 ">
              <p style="margin-bottom:0;">Product Child Items</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Child Product</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Child Record Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Class Child Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Default Selected Criteria</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Eligibility Criteria Comments</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Is Optional</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Max Quantity</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Min, Max, Default</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Parent Product</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Pricing Formula</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Pricing Source</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Required Criteria</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Select Validation Criteria</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Select Validation Message</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">SeqNumber</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Sub Parent Product</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d186397e279 ">
              <p style="margin-bottom:0;">Vlocity States</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">DTP State Model Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">No Delete</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">No Update</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">State Record Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d186397e279 ">
              <p style="margin-bottom:0;">Vlocity State Models</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Field API Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Object API Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Type Field Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Type Field Value</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d186397e279 ">
              <p style="margin-bottom:0;">Vlocity State Transitions</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Alternate</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Default Transition</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Description</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">From</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">State Transition Completion Criteria</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">To</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d186397e279 ">
              <p style="margin-bottom:0;">Vlocity State Transition Rules</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Active</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Conditions</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Execution Sequence</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Failure Message</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">False Action</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">Success Message</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e285 ">
              <p style="margin-bottom:0;">True Action</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d186397e291 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
        </tbody>
      </table>

## Next Steps

Ready to get started? Learn how to assign this permission set [here](https://developer.salesforce.com/docs/atlas.en-us.securityimplguide.meta/securityimplguide/perm_sets_manage_assignments.htm).