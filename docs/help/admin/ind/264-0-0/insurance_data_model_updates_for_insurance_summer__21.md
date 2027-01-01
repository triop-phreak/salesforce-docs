---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d0e55f77e0c7d66eff52028556596de0a03ff5e13620b26fb0972a7c6d21e08
title: Data Model Updates for Insurance Summer '21
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_data_model_updates_for_insurance_summer__21.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_data_model_updates_for_insurance_summer__21.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cebc0115b2bfa3cccc165bdf1f65eb85df24a7934cd27b2fa16226a78cbb82f9
description: "The data model updates for this release:"
products:
  - Insurance
release: "264"
---
# Data Model Updates for Insurance Summer '21

The data model updates for this release:

## New Data Model Objects

We added this object to the data model for this release:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d156568e42">
              <p style="margin-bottom:0;">New Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d156568e48">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="New Object" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d156568e42 ">
              <p style="margin-bottom:0;">Orchestration Item Relationship</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d156568e48 ">
              <p>Generic orchestration item relationship. Use this object
                during a supplemental order to maintain the continuity chain of
                dependencies.</p>
              <p>This object includes the following
                fields:</p>
              <ul>
                <li>
                  <p>Item</p>
                </li>

                <li>
                  <p>Related Item</p>
                </li>

                <li>
                  <p>Relationship Type: The type of
                    relationship between the pair of orchestration items.</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Enhanced Data Model Objects

We added fields and made other enhancements to the following objects for this release:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156568e121">
              <p style="margin-bottom:0;">Enhanced Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156568e127">
              <p style="margin-bottom:0;">What's Changed</p>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156568e136">
              <p style="margin-bottom:0;">Product</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156568e142">
              <p>We added the following field:</p>
              <ul>
                <li>
                  <p>Fulfillment Behavior</p>
                </li>

              </ul>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156568e160">
              <p style="margin-bottom:0;">Orchestration Item Definition</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156568e166">
              <p>We added the following field:</p>
              <ul>
                <li>
                  <p>Callout Parameters: The parameters
                    for request payload generation in the system interface.</p>
                </li>

              </ul>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156568e184">
              <p style="margin-bottom:0;">Orchestration Item</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156568e190">
              <p>We added the following fields:</p>
              <ul>
                <li>
                  <p>Callout Parameters: The parameters
                    for request payload generation in the system interface.</p>
                </li>

                <li id="insurance_data_model_updates_for_insurance_summer__21__uuid-25dbe29c-9a64-e27c-2e42-8366f83d3c88_listitem-idm3283247336353614"><a name="insurance_data_model_updates_for_insurance_summer__21__uuid-25dbe29c-9a64-e27c-2e42-8366f83d3c88_listitem-idm3283247336353614"><!-- --></a>
                  <p>Process After</p>
                </li>

                <li id="insurance_data_model_updates_for_insurance_summer__21__uuid-25dbe29c-9a64-e27c-2e42-8366f83d3c88_listitem-idm3283247336362188"><a name="insurance_data_model_updates_for_insurance_summer__21__uuid-25dbe29c-9a64-e27c-2e42-8366f83d3c88_listitem-idm3283247336362188"><!-- --></a>
                  <p>Process After Expression</p>
                </li>

              </ul>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156568e220">
              <p style="margin-bottom:0;">Quote</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156568e226">
              <p>We added the following field:</p>
              <ul>
                <li>
                  <p>Commission Amount: The commission
                    amount calculated for the specified quote.</p>
                </li>

              </ul>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156568e245">
              <p style="margin-bottom:0;">Fulfilment Request Line</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156568e251">
              <p id="insurance_data_model_updates_for_insurance_summer__21__uuid-25dbe29c-9a64-e27c-2e42-8366f83d3c88_para-idm2663226807481998"><a name="insurance_data_model_updates_for_insurance_summer__21__uuid-25dbe29c-9a64-e27c-2e42-8366f83d3c88_para-idm2663226807481998"><!-- --></a>We added the following field:</p>
              <ul>
                <li>
                  <p>Main Fulfilment Request Line Id:
                    This field looks up to the main fulfilment request line item.</p>
                </li>

              </ul>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156568e269">
              <p style="margin-bottom:0;">Order Product</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156568e275">
              <p id="insurance_data_model_updates_for_insurance_summer__21__uuid-25dbe29c-9a64-e27c-2e42-8366f83d3c88_para-idm2663226807236690"><a name="insurance_data_model_updates_for_insurance_summer__21__uuid-25dbe29c-9a64-e27c-2e42-8366f83d3c88_para-idm2663226807236690"><!-- --></a>We added the following field:</p>
              <ul>
                <li>
                  <p>Main Order Item Id: This field
                    looks up to the main order line item. </p>
                </li>

              </ul>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156568e293">
              <p style="margin-bottom:0;">Vlocity DataRaptor Bundle</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156568e299">
              <p>We added the following field:</p>
              <ul>
                <li>
                  <p>OM Plus Enabled: Enables OM plus
                    sync for this object. </p>
                </li>

              </ul>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156568e317">
              <p style="margin-bottom:0;">Vlocity DataRaptor Map Item</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d156568e323">
              <p>We added the following field:</p>
              <ul>
                <li>
                  <p>OM Plus Enabled: Enables OM plus
                    sync for this object.</p>
                </li>

              </ul>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Vlocity DataRaptor Map Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d156568e121 d156568e136 d156568e160 d156568e184 d156568e220 d156568e245 d156568e269 d156568e293 d156568e317 ">
              <p style="margin-bottom:0;">Integration Retry Policy</p>
            </td>

            <td data-label="We added the following field: OM Plus Enabled: Enables OM plus sync for this object." class="slds-cell-wrap" style="vertical-align:top;" headers="d156568e127 d156568e142 d156568e166 d156568e190 d156568e226 d156568e251 d156568e275 d156568e299 d156568e323 ">
              <p>We added the following field:</p>
              <ul>
                <li>
                  <p>Retry Intervals</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>