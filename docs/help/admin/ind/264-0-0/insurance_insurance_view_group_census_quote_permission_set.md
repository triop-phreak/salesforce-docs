---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44736d3dc43e54cfc520555a4edc2b1c3a86a08e44279b5be2445b2235a16e66
title: Insurance View Group Census Quote Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insurance_view_group_census_quote_permission_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_view_group_census_quote_permission_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa4e185ad1c5bb206395eba0116940c072480f892f37628f9f3e27965273ac28
description: Give your agents access to view group census quotes.
products:
  - Insurance
release: "264"
---
# Insurance View Group Census Quote Permission Set

Give your agents access to view group census quotes.

## Access Provided by the Insurance View Group Census Quote Permission Set

This permission set is delivered in the Insurance managed package and provides read-only access to the following objects:

- Account
- Attribute
- Attribute Assignment
- Attribute Category
- Compiled Attribute Override
- Contact
- Contract
- Contract Group Plan
- Group Census
- Jurisdiction
- Opportunity
- Pricebook
- Price List
- Price List Entry
- Product
- Product Requirement
- Quote
- Quote Item Relationship
- Quote Pricing Adjustment

Additionally, this permission set grants read-only access to certain fields on some of the objects listed above.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d287342e167">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d287342e173">
              <p style="margin-bottom:0;">Field</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="7" style="text-align:left;vertical-align:top;" headers="d287342e167 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Billing Address</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Calculated Address</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Industry</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Phone</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">Primary Contact</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Website</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="15" style="vertical-align:top;" headers="d287342e167 ">
              <p style="margin-bottom:0;">Attribute Assignment</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Object </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Attribute</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Category Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Attribute Unique Code</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Attribute Display Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Attribute Filterable</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Attribute Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Rate Band Tier</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Rating Type</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Is Rating Attribute</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Rating Input </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Rating Output </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Valid Values Data</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Value Data Type</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d287342e167 ">
              <p style="margin-bottom:0;">Compiled Attribute Override</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Attribute Default Values</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Attribute Metadata</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Attribute Rules</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">JSON Attribute</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Product Child Item</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d287342e167 ">
              <p style="margin-bottom:0;">Opportunity</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Account Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="58" style="vertical-align:top;" headers="d287342e167 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Approved By</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Approved On</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Attribute Default Values</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Attribute Metadata</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Attribute Rules</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Availability</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Carrier</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Class</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Is Configurable</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Has Custom Attribute Process</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Data Mapper Bundle Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Default Image</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">Description </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Display URL</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Effective Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Eligibility Criteria</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">End Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">End of Life Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Enrollment Status</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">External Data Source</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">External ID</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">Family</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Formulary</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Global Key</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Image</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Instance Key Formula</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">JSON Attribute</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Last Publish Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Lifecycle Status</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Line of Business</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Market Segment</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Is Orderable</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Parent Class</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Parent Class Code</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Pricing Formula</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Pricing Source </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Product Code</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Product Spec</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Provider Network</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Rate Band</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Rating Calculation Procedure Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Rating Procedure Type</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Is Recommended</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Record Type Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Replacement Product</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Reverse Processing Mode</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Selling End Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Selling Start Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Specification Sub Type</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Specification Type</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Standard Premium</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Sub Type</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Term</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Tier</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Total Insured Formula</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Track as Agreement</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="16" style="vertical-align:top;" headers="d287342e167 ">
              <p style="margin-bottom:0;">Product Child Item</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Child Product</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Child Record Type</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Parent Product Child Item</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Default Selected Criteria</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Eligibility Criteria</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Is Optional</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Maximum Quantity </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Minimum Quantity</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Parent Product</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Pricing Formula</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Pricing Source</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Required Criteria</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Select Validation Criteria</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Select Validation Message</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Sequence Number</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Sub Parent Specification </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="33" style="vertical-align:top;" headers="d287342e167 ">
              <p style="margin-bottom:0;">Quote</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">AccountId </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Commission Amount</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">ContactId</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Days Remaining</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Effective Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">End Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">GroupCensusStdId__c</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Jurisdiction</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Monthly Premium</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Primary Product</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Primary Root Item</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Rating Type</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Record Type Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">Root Item Total</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Source Asset</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Standard Premium</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">Source System</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">Source System Identifier</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Term</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Total Amount</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Total Amount for Term Difference</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Total Fee Amount</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Total Fee for Term</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Total Fee for Term Difference</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Total Premium for Term</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Total Premium for Term Difference</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Total Price (TotalPrice)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Total Sum Insured</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Total Tax Amount</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Total Tax for Term</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Total Tax for Term Difference</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d287342e167 ">
              <p style="margin-bottom:0;">Quote Item Relationship</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Attribute Selected Values</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Child Quote Line Item</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Parent Quote Line Item</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="28" style="vertical-align:top;" headers="d287342e167 ">
              <p style="margin-bottom:0;">Quote Line Item</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Attribute Metadata Changes</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Attribute Selected Values</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Calculated Price JSON</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Fee Amount</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Image </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">Item Name</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Jurisdiction</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Need Reprice</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Parent Item ID (ParentItemId2__c)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">ParentItemID (ParentItemId__c)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Pricing Log Data </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Pricing Source</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Primary Child Line Item</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Product Child Item</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Product Child Item Sequence</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">Product Name</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Rating Type</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">Record Type Name </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Relationship Type</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Renew Source Plan</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">Root Item</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Sub Parent Item Id</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">Source System Identifier</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Tax Amount</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Total Amount</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Total Price</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">Total Sum Insured</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">Type</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d287342e167 ">
              <p style="margin-bottom:0;">Quote Pricing Adjustment</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Adjustment Type</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Amount</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Price List Entry</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d287342e173 ">
              <p style="margin-bottom:0;">Quote Item</p>
            </td>

          </tr>
        </tbody>
      </table>

## Next Steps

Ready to get started? Learn how to assign this permission set [here](https://developer.salesforce.com/docs/atlas.en-us.securityimplguide.meta/securityimplguide/perm_sets_manage_assignments.htm).