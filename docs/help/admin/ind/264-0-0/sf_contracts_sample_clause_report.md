---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a89f833257990c32db309861bc8dac743257ceef9adfac2743af7de6232cf49c
title: Sample Clause Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_sample_clause_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_sample_clause_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc8ed99ab8e583c5911e5d22383f20cf93857b536b33cef09397ae17473c0a9e
description: Add fields to your report as columns, group by rows and columns, filter report data, and add a chart. Then customize your report to view the desired clause data.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Sample Clause Report

Add fields to your report as columns, group by rows and columns, filter report data, and add a chart. Then customize your report to view the desired clause data.

## Clause Report Filters

A modified clause is not regarded as a document clause and is converted to plain text, unless only formatting changes were made.

![Filters applied in a clause report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_clause_report_2.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30%">
          <col style="width:70%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67310e53">Filter by</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67310e56">Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Filter by" class="slds-cell-wrap" style="vertical-align:top;" headers="d67310e53 ">Outline: Groups</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d67310e56 ">
              <ul>
                <li>
                  <p>Reference Object by Contract Document Version: Contract: Contract Number</p>
                </li>

                <li>
                  <p>Reference Object by Contract Document Version: Version Number</p>
                </li>

                <li>
                  <p>Content Type</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Filter by" class="slds-cell-wrap" style="vertical-align:top;" headers="d67310e53 ">Outline: Columns</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d67310e56 ">
              <ul>
                <li>
                  <p>Content Generation Source</p>
                </li>

                <li>
                  <p>Reference Object by Contract Document Version: Name</p>
                </li>

                <li>
                  <p>Standard Content Object: Name</p>
                </li>

                <li>
                  <p>Content</p>
                </li>

                <li>
                  <p>Standard Content Object: Document Clause ID</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Filter by" class="slds-cell-wrap" style="vertical-align:top;" headers="d67310e53 ">Filters</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d67310e56 ">
              <ul>
                <li>
                  <p>Show Me: All document authored contents</p>
                </li>

                <li>
                  <p>Created Date: All Time</p>
                </li>

                <li>
                  <p>Reference Object by Contract Document Version: Contract Document Number:</p>
                  <ul>
                    <li>
                      <p>Operator: equals</p>
                    </li>

                  </ul>

                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Show record count as Donut

![Clause record count in the donut format](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_clause_report_1.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67310e204">Filter by</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67310e207">Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Filter by" class="slds-cell-wrap" style="vertical-align:top;" headers="d67310e204 ">Value</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d67310e207 ">Record Count</td>

          </tr>
          <tr class="">
            <td data-label="Filter by" class="slds-cell-wrap" style="vertical-align:top;" headers="d67310e204 ">Sliced By</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d67310e207 ">Content Type</td>

          </tr>
          <tr class="">
            <td data-label="Filter by" class="slds-cell-wrap" style="vertical-align:top;" headers="d67310e204 ">Select these checkboxes</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d67310e207 ">
              <ul>
                <li>
                  <p>Show Values</p>
                </li>

                <li>
                  <p>Combine Small Groups into “Others”</p>
                </li>

                <li>
                  <p>Show Total</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Filter by" class="slds-cell-wrap" style="vertical-align:top;" headers="d67310e204 ">Legend Position</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d67310e207 ">Right</td>

          </tr>
        </tbody>
      </table>