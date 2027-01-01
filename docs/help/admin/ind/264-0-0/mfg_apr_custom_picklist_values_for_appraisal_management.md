---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67ffe2016052d5da0e7ecd712f2b65fd812077f4f986ddcadfc25072db46d4d3
title: Custom Picklist Values for Appraisal Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_apr_custom_picklist_values_for_appraisal_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_apr_custom_picklist_values_for_appraisal_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b91cc7e0734a76a9a4584c8483af6a5aeef81aacc9b8fd902f9733f95dabe8eb
description: Configure picklist values for certain fields on the objects related to Appraisal Management in the object manager to capture asset information precisely.
products:
  - Manufacturing
release: "264"
---
# Custom Picklist Values for Appraisal Management

Configure picklist values for certain fields on the objects related to Appraisal Management in the object manager to capture asset information precisely.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109279e70">Object</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109279e73">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109279e76">Examples</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e70 ">Appraisal</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e73 ">Purpose Type</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e76 "><a name="mfg_apr_custom_picklist_values_for_appraisal_management__ul_bvl_wwd_zcc"><!-- --></a>
            <ul id="mfg_apr_custom_picklist_values_for_appraisal_management__ul_bvl_wwd_zcc">
              <li>Trade-In</li>

              <li>Sale</li>

              <li>Valuation</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e70 ">Appraisal</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e73 ">Status</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e76 "><a name="mfg_apr_custom_picklist_values_for_appraisal_management__ul_c5f_pnh_tdc"><!-- --></a>
            <ul id="mfg_apr_custom_picklist_values_for_appraisal_management__ul_c5f_pnh_tdc">
              <li>Initial Valuation</li>

              <li>Visit Scheduled</li>

              <li>Under Approval</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e70 ">Appraisal Item</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e73 ">Type</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e76 ">Asset (Default)</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e70 ">Appraisal Item</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e73 ">Make Name</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e76 ">Apex Manufacturing</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e70 ">Appraisal Item</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e73 ">Model Name</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e76 ">AX1000, MX450</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e70 ">Appraisal Item</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e73 ">Model Year</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e76 "><a name="mfg_apr_custom_picklist_values_for_appraisal_management__ul_dcq_s4h_tdc"><!-- --></a>
            <ul id="mfg_apr_custom_picklist_values_for_appraisal_management__ul_dcq_s4h_tdc">
              <li>2022</li>

              <li>2023</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e70 ">Appraisal Item</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e73 ">Condition Type</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e76 "><a name="mfg_apr_custom_picklist_values_for_appraisal_management__ul_kv3_mph_tdc"><!-- --></a>
            <ul id="mfg_apr_custom_picklist_values_for_appraisal_management__ul_kv3_mph_tdc">
              <li>Fair</li>

              <li>Good</li>

              <li>Very Good</li>

              <li>Excellent</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e70 ">Appraisal Item</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e73 ">Ownership Type</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e76 "><a name="mfg_apr_custom_picklist_values_for_appraisal_management__ul_tzy_nqh_tdc"><!-- --></a>
            <ul id="mfg_apr_custom_picklist_values_for_appraisal_management__ul_tzy_nqh_tdc">
              <li>First Owner</li>

              <li>Second Owner</li>

              <li>Leased Equipment</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e70 ">Appraisal Item Add On</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e73 ">Type</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e76 ">
            <ul>
              <li>Industrial Safety Cage</li>

              <li>Software License Upgrade</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e70 ">Appraisal Item Provider Valuation</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e73 ">Provider Name</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e76 "><a name="mfg_apr_custom_picklist_values_for_appraisal_management__ul_eny_grh_tdc"><!-- --></a>
            <ul id="mfg_apr_custom_picklist_values_for_appraisal_management__ul_eny_grh_tdc">
              <li>JD Power</li>

              <li>Kelly Blue Book (KBB)</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e70 ">Appraisal Adjustment</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e73 ">Type</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e76 "><a name="mfg_apr_custom_picklist_values_for_appraisal_management__ul_ecv_jrh_tdc"><!-- --></a>
            <ul id="mfg_apr_custom_picklist_values_for_appraisal_management__ul_ecv_jrh_tdc">
              <li>Markup</li>

              <li>Discount</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e70 ">Appraisal Adjustment</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e73 ">Status</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d109279e76 ">
            <ul>
              <li>Under Review</li>

              <li>Approved</li>

              <li>Rejected</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>