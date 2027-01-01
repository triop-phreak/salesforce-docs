---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46beb47eaeaab8e83a78d76e5244185e29e855586dc96cbff372685cfb001ac6
title: Clause Extraction Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_clause_extraction_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_clause_extraction_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7203f0169f00ec068c16bf68acde7471de393fdeeca1d287829dab12f570e47
description: Regulation clause extraction has six statuses.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Clause Extraction Results

Regulation clause extraction has six statuses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Government Cloud with Lightning Scheduler, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, and Public Sector Solutions <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

Clause Extraction Results

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30%">
          <col style="width:70%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13176e70"> Status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13176e73">Supported Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d13176e70 ">Extraction in Progress</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d13176e73 ">Wait for the status to change to Review Not Started to review the extracted content.
              You can delete the extracted file only when the extraction is in progress.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d13176e70 ">Review Not Started</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d13176e73 ">Initiate the review and save the extracted clauses to the regulation and regulation
              version.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d13176e70 ">Review in Progress</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d13176e73 ">Continue the review of the extracted clauses.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d13176e70 ">Review Completed</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d13176e73 ">
              <p>Add the extracted clauses to the regulation and regulation version.</p>
              <p style="margin-bottom:0;">Clauses are
                available to be viewed only for 90 days.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d13176e70 ">Extraction Failed</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d13176e73 ">Delete the extraction record and reinitiate the PDF extraction.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d13176e70 ">Review Expired</td>

            <td data-label="Supported Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d13176e73 ">Clauses are available for review for 90 days, then they expire.</td>

          </tr>
        </tbody>
      </table>