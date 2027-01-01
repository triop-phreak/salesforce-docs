---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59f59ba7791599441b10f2156ce9c85fdca32b6b4c761a732cd36aa2f27ad7b3
title: Review Generative AI Summary Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_gen_ai_summaries_review_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_review_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26cae65bff16fe36d068bf36c1545571699b7d2a04b9efb4e1c25680bcfb8c75
description: To make sure each persona summary gets the right data, review the flows that gather record and related data for the member, patient, and provider summaries.
products:
  - Health
release: "264"
---
# Review Generative AI Summary Flows

To make sure each persona summary gets the right data, review the flows that gather record and related data for the member, patient, and provider summaries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54645e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54645e64 ">To review and edit flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54645e64 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open the flows that supports generative AI summaries and review the data space for each Get Records element. Make sure that the Data Space referenced in the element matches data space that contains your summary data.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54645e118">Summary</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54645e121">Flow</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54645e124">Get Records Elements</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d54645e118 ">Member Summary</td>

                <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d54645e121 ">Generate Member Summary</td>

                <td data-label="Get Records Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d54645e124 ">
                  <p>Get Account </p>
                  <p>Get Healthcare Provider for Individual Practitioner</p>
                  <p style="margin-bottom:0;">Get
                    Insurance Member Content Document Reference</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d54645e118 ">Patient Summary</td>

                <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d54645e121 ">Generate Patient Summary</td>

                <td data-label="Get Records Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d54645e124 ">
                  <p>Get Account </p>
                  <p>Get Healthcare Provider for Individual Practitioner</p>
                  <p style="margin-bottom:0;">Get Patient
                    Content Document Reference</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d54645e118 ">Provider Summary</td>

                <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d54645e121 ">Generate Provider Summary</td>

                <td data-label="Get Records Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d54645e124 ">
                  <p>Get Account</p>
                  <p>Get Facility Healthcare Provider</p>
                  <p>Get Facility Provider Content
                    Document Reference</p>
                  <p>Get Healthcare Provider for Individual Practitioner</p>
                  <p style="margin-bottom:0;">Get
                    Provider Content Document Reference</p>
                </td>

              </tr>
            </tbody>
          </table>
3. Save your work.