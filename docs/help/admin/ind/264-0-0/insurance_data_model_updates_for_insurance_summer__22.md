---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 579ac07bd1eba3bb097cd946d442f310188a8f0b0e0aba03640d1ad195911466
title: Data Model Updates for Insurance Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_data_model_updates_for_insurance_summer__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_data_model_updates_for_insurance_summer__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2e16859456f3cf5b9d2c35657993acdd90b3a698ddb9b0208b02c370034054e
description: Explore new and enhanced data model objects for this release.
products:
  - Insurance
release: "264"
---
# Data Model Updates for Insurance Summer '22

Explore new and enhanced data model objects for this release.

## Enhanced Data Model Objects

We added fields and made other enhancements to the following objects for this release:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d392371e42">
              <p style="margin-bottom:0;">Enhanced Data Model Objects</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d392371e48">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Enhanced Data Model Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d392371e42 ">
              <p style="margin-bottom:0;">QuoteLineItem</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d392371e48 ">
              <p>This object includes the following new field:</p>
              <ul>
                <li>
                  <p>Commission Amount: The commission
                    amount calculated for this quote line item.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Data Model Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d392371e42 ">
              <p style="margin-bottom:0;">Orchestration Item Definition</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d392371e48 ">
              <p>This object includes the following new field:</p><a name="insurance_data_model_updates_for_insurance_summer__22__uuid-8936f01e-d6d3-afa5-8570-835fc790c9fc_itemizedlist-idm3283306446371356"><!-- --></a>
              <ul id="insurance_data_model_updates_for_insurance_summer__22__uuid-8936f01e-d6d3-afa5-8570-835fc790c9fc_itemizedlist-idm3283306446371356">
                <li>
                  <p>Salesforce Queue Name: The name
                    of the Salesforce queue that Order Management assigns the manual task
                    to during orchestration.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Data Model Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d392371e42 ">
              <p style="margin-bottom:0;">Orchestration Item</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d392371e48 ">
              <p>This object includes the following new field:</p><a name="insurance_data_model_updates_for_insurance_summer__22__uuid-8936f01e-d6d3-afa5-8570-835fc790c9fc_itemizedlist-idm3284959669557033"><!-- --></a>
              <ul id="insurance_data_model_updates_for_insurance_summer__22__uuid-8936f01e-d6d3-afa5-8570-835fc790c9fc_itemizedlist-idm3284959669557033">
                <li>
                  <p>Salesforce Queue Name: The name
                    of the Salesforce queue that Order Management assigns the manual task
                    to during orchestration.</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>