---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c67e9e7e53c401f07268a66f2538f0d29fc3d8a56f02d244e70db2c49a34188
title: Considerations for Using the Quote Census Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_considerations_for_using_the_quote_census_lightning_web_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_considerations_for_using_the_quote_census_lightning_web_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 858eeb7b5f15d3f4cc1b68d9ca46bf74fed9e2ef9abe4b56ca1293bec1256703
description: The Quote Census Lightning web component provides insurance carrier administrators and brokers a straightforward workflow for managing census data in small and medium group quotes.
products:
  - Insurance
release: "264"
---
# Considerations for Using the Quote Census Lightning Web Component

The Quote Census Lightning web component provides insurance carrier administrators and brokers a straightforward workflow for managing census data in small and medium group quotes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131386e36">
            <p style="margin-bottom:0;">Quote Census Lightning Web Component</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131386e42">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Quote Census Lightning Web Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d131386e36 ">
            <p style="margin-bottom:0;">insGroupCensus</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d131386e42 ">
            <p style="margin-bottom:0;">Use this component in record pages such as the Quote record page. It works with Group Census Member records in the Salesforce data model, and on Customer Community portals such as a broker portal</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Quote Census Lightning Web Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d131386e36 ">
            <p style="margin-bottom:0;">insOsGroupCensus</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d131386e42 ">
            <p style="margin-bottom:0;">Use this component for census uploads in an OmniScript quote workflow. It works with Group Census Member records in the Salesforce data model.</p>
          </td>

        </tr>
      </tbody>
    </table>

## CSV Record Requirements

If you use CSV files as source files for group census data, prepare the data to ensure a smooth upload.

- CSV files can't have an extra empty line at the end of the file.
- Remove any trailing spaces before the comma in all column headers to improve upload performance.
- Define `Relationship to Primary Member` as Self, Spouse, or Child.