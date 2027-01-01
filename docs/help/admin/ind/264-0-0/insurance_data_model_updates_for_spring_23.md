---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b37b53e14baf5b48bf9b920157b82f5316155ed20232704084942adbfec90da
title: Data Model Updates for Insurance Spring '23
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_data_model_updates_for_spring_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_data_model_updates_for_spring_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c018e35688cac720bb2f9b10d646a7e741ea663f60e3a7b87697aee1037fe4f
description: Explore new and enhanced data model objects for this release.
products:
  - Insurance
release: "264"
---
# Data Model Updates for Insurance Spring '23

Explore new and enhanced data model objects for this release.

## New Data Model Objects

We added these new objects to the data model for this release:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d283466e44">
              <p style="margin-bottom:0;">New Data Model Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d283466e50">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="New Data Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d283466e44 ">
              <p style="margin-bottom:0;">Fulfilment Diagram</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d283466e50 ">
              <p style="margin-bottom:0;">The name of the fulfilment diagram.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="New Data Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d283466e44 ">
              <p style="margin-bottom:0;">Fulfilment Diagram OPD</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d283466e50 ">
              <p>Represents a junction between a Fulfilment Diagram and an Orchestration Plan Definition.</p>
              <p>This object includes these fields:
              </p>
              <ul>
                <li>
                  <p>Fulfilment Diagram: the parent Fulfilment Diagram associated with the detail Fulfilment Diagram OPD.</p>
                </li>

                <li>
                  <p>Orchestration Plan Definition: The detail Orchestration Plan Definition associated with the parent Fulfilment Diagram OPD.</p>
                </li>

                <li>
                  <p>Swimlane Order: The swimlane display order for the Orchestration Plan Definition. For example, if 3 is specified, the Orchestration Plan Definition displays in the third swimlane. Minimum of 1 and maximum of 99. </p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Enhanced Data Model Objects

We added fields and made other enhancements to these objects for this release:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d283466e138">
              <p style="margin-bottom:0;">Enhanced Data Model Objects</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d283466e144">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Enhanced Data Model Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d283466e138 ">
              <p style="margin-bottom:0;">Price List Entry</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d283466e144 ">
              <p>This object includes this new field:</p><a name="insurance_data_model_updates_for_spring_23__uuid-8936f01e-d6d3-afa5-8570-835fc790c9fc_itemizedlist-idm3284959669557033"><!-- --></a>
              <ul id="insurance_data_model_updates_for_spring_23__uuid-8936f01e-d6d3-afa5-8570-835fc790c9fc_itemizedlist-idm3284959669557033">
                <li>
                  <p>Price Book Entry: A text field to contain the Price Book Entry ID value.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Data Model Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d283466e138 ">
              <p style="margin-bottom:0;">User</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d283466e144 ">
              <p>This object includes this new field:</p>
              <ul>
                <li>
                  <p>DocuSign Named Credential </p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>