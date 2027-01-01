---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2799d40f233d06a84239284ecebe8d3194a551913cf05253f4731ed6b6664fed
title: Insurance Create/Update Quote Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insurance_create_update_quote_permission_set_593987.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insurance_create_update_quote_permission_set_593987.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbcdb29ddb964a9d080c6b2c5677d1720c6e7b9606405eb628a1247c07e8e0ba
description: Give your agents access to just what they need to create and update quotes with the Insurance Create/Update Quote permission set.
products:
  - Insurance
release: "264"
---
# Insurance Create/Update Quote Permission Set

Give your agents access to just what they need to create and update quotes with the Insurance Create/Update Quote permission set.

## Access Provided by the Insurance Create/Update Quote Permission Set

This permission set is delivered in the Insurance managed package and provides Read access to the following objects:

- Attribute Assignment
- Compiled Attribute Override
- Contact
- Contract
- Jurisdiction
- Pricebook
- Price List
- Price List Entry
- Producer Commission
- Product
- Product Child Item
- Product Requirement
- Vlocity Action
- Vlocity State
- Vlocity State Model
- Vlocity State Model Version
- Vlocity State Transition
- Vlocity State Transition Rule

This permission set provides Read and Create access to the following object:

- Trailing Document Placeholder

This permission set provides Read, Edit, and Create access to the following objects:

- Account
- Opportunity
- Quote
- Quote Item Relationship

The Insurance Create/Update Quote permission set also provide Read, Edit, Create, and Delete access to these objects:

- Quote Line Item
- Quote Line Item Group Class
- Quote Pricing Adjustment

Additionally, this permission set grants access to certain fields on some of the objects listed above.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d395607e230">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d395607e236">
              <p style="margin-bottom:0;">Field</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d395607e242">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="7" style="text-align:left;vertical-align:top;" headers="d395607e230 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Billing Address</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Calculated Address</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Industry</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Phone</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Website</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="15" style="vertical-align:top;" headers="d395607e230 ">
              <p style="margin-bottom:0;">Attribute Assignment</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Assigned to Object</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Attribute</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Attribute Category Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Attribute Code</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Attribute Display Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Attribute Filterable</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Attribute Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Rate Band Tier</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Rating</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Rating Attributes Use</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Rating Input Mapping</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Rating Output Mapping</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Valid Values Data</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Value</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Value Data Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d395607e230 ">
              <p style="margin-bottom:0;">Compiled Attribute Override</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Attribute Default Values</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Attribute Metadata</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Attribute Rules</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">JSONAttribute</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Product Child Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d395607e230 ">
              <p style="margin-bottom:0;">Opportunity</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Account Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="58" style="vertical-align:top;" headers="d395607e230 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Approved By</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Approved On</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Attribute Default Values</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Attribute Metadata</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Attribute Rules</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Availability</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Carrier</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Class</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Configurable</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Custom Attribute Process</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Data Mapper Bundle Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Default Image</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Display URL</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Effective Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Eligibility Criteria</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">End Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">End of Life Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Enrollment Status</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">External Data Source</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">External ID</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Formulary</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Global Key</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Image</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Instance Key Formula</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">JSONAttribute</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Last Publish Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Lifecycle Status</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Line of Business</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Market Segment</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Orderable</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Parent Class</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Parent Class Code</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Pricing Formula</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Pricing Source Mapping</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Product Code</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Product Description</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Product Family</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Product Spec</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Provider Network</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Rate Band</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Rating Procedure Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Rating Procedure Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Recommended</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Record Type Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Replacement Product</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Reserve Processing Mode</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Selling End Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Selling Start Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Specification Sub Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Specification Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Standard Premium</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Sub Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Term</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Tier</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Total Insured Formula</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Track as Agreement</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="16" style="vertical-align:top;" headers="d395607e230 ">
              <p style="margin-bottom:0;">Product Child Item</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Child Product</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Child Record Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Class Child Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Default Selected Criteria</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Eligibility Criteria Comments</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Is Optional</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Max Quantity</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Min, Max, Default</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Parent Product</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Pricing Formula</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Pricing Source</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Required Criteria</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Select Validation Criteria</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Select Validation Message</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">SeqNumber</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Sub Parent Product</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="32" style="text-align:left;vertical-align:top;" headers="d395607e230 ">
              <p style="margin-bottom:0;">Quote</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Account Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Census</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Commission Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Contact Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Days Remaining</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Effective Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">End Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Jurisdiction</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Market Segment</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Monthly Premium</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Primary Quoted Product</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Primary Root Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Rating Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Record Type Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Source Asset</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Standard Premium</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Term</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Total Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Total Amount for Term Difference</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Total Fee Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Total Fee for Term</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Total Fee for Term Difference</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Total Premium for Term</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Total Premium for Term Difference</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Total Price (RootItemTotal__c)</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Total Price (TotalPrice)</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Total Sum Insured</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Total Tax Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Total Tax for Term</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Total Tax for Term Difference</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="3" style="text-align:left;vertical-align:top;" headers="d395607e230 ">
              <p style="margin-bottom:0;">Quote Item Relationship</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Attribute Selected Values</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Child Quote Line Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Parent Quote Line Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="28" style="vertical-align:top;" headers="d395607e230 ">
              <p style="margin-bottom:0;">Quote Line Item</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Attribute Metadata Changes</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Attribute Selected Values</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">CalculatedPriceJSON</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Census</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Fee Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Image &amp; Icon</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Jurisdiction</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Name (ItemName__c)</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Name (ProductName__c)</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Need Reprice</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Parent Item ID (ParentItemId2__c)</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Parent Item ID (ParentItemId__c)</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Pricing Log</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Pricing Source</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Primary Child Line Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Product Child Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Product Child Item Sequence</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Product Record Type Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Product Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Rating Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Relationship Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Renew Source Plan</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">RootItemID</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Sub Parent Item Id</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Tax Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Total Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Total Price</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Total Sum Insured</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="4" style="text-align:left;vertical-align:top;" headers="d395607e230 ">
              <p style="margin-bottom:0;">Quote Pricing Adjustment</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Adjustment Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Amount</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Quote Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Tax/Fee Id</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="16" style="vertical-align:top;" headers="d395607e230 ">
              <p style="margin-bottom:0;">Trailing Document Placeholder</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Application</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Asset</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Case</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Claim</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Claim Line Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Contract</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Due Date</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Involved Injury</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Involved Property</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Lead</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Quote</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Trailing Document Category</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d395607e230 ">
              <p style="margin-bottom:0;">Vlocity State</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">DTP State Model Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">No Delete</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">No Update</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">State Record Type</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d395607e230 ">
              <p style="margin-bottom:0;">Vlocity State Model</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Field Name API</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Object API Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Type Field Name</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Type Field Value</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d395607e230 ">
              <p style="margin-bottom:0;">Vlocity State Transition</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Alternate</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Default Transition</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Description</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">From</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">State Transition Completion Criteria</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">To</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d395607e230 ">
              <p style="margin-bottom:0;">Vlocity State Transition Rule</p>
            </td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Active</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Conditions</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Execution Sequence</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Failure Message</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">False Action</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">Success Message</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e236 ">
              <p style="margin-bottom:0;">True Action</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d395607e242 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
        </tbody>
      </table>

## Next Steps

Ready to get started? Learn how to assign this permission set [here](https://developer.salesforce.com/docs/atlas.en-us.securityimplguide.meta/securityimplguide/perm_sets_manage_assignments.htm).