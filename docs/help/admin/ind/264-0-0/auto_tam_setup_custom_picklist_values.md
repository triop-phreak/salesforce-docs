---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db676d6ee7ac14e284be5b2fe7f0ce2b924aaa368a91a12571852cce4dfba2ae
title: Custom Picklist Values for Appraisal Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_tam_setup_custom_picklist_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_tam_setup_custom_picklist_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9c415e4027f81e20046ae41d3038736eeee39e79c4715c86c6e52351e7e79b5
description: Configure picklist values for certain fields on the objects related to Appraisal Management to enable the simple guided appraisal flow to capture vehicle information precisely.
products:
  - Automotive
release: "264"
---
# Custom Picklist Values for Appraisal Management

Configure picklist values for certain fields on the objects related to Appraisal Management to enable the simple guided appraisal flow to capture vehicle information precisely.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

You must add these picklist values before you use the guided flows for initiating appraisals.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69388e73">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69388e76">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69388e79">Examples</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e73 ">Appraisal</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e76 ">Purpose Type</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e79 "><a name="auto_tam_setup_custom_picklist_values__ul_bvl_wwd_zcc"><!-- --></a>
              <ul id="auto_tam_setup_custom_picklist_values__ul_bvl_wwd_zcc">
                <li>Trade-In</li>

                <li>Sale</li>

                <li>Valuation</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e73 ">Appraisal</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e76 ">Status</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e79 "><a name="auto_tam_setup_custom_picklist_values__ul_c5f_pnh_tdc"><!-- --></a>
              <ul id="auto_tam_setup_custom_picklist_values__ul_c5f_pnh_tdc">
                <li>Initial Valuation</li>

                <li>Visit Scheduled</li>

                <li>Under Approval</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e73 ">Appraisal Item</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e76 ">Registration State</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e79 "><a name="auto_tam_setup_custom_picklist_values__ul_gs3_b4h_tdc"><!-- --></a>
              <ul id="auto_tam_setup_custom_picklist_values__ul_gs3_b4h_tdc">
                <li>New York</li>

                <li>Texas</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e73 ">Appraisal Item</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e76 ">Make Name</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e79 "><a name="auto_tam_setup_custom_picklist_values__ul_uvh_24h_tdc"><!-- --></a>
              <ul id="auto_tam_setup_custom_picklist_values__ul_uvh_24h_tdc">
                <li>Neo Motors</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e73 ">Appraisal Item</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e76 ">Model Name</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e79 "><a name="auto_tam_setup_custom_picklist_values__ul_mfn_q4h_tdc"><!-- --></a>
              <ul id="auto_tam_setup_custom_picklist_values__ul_mfn_q4h_tdc">
                <li>NeoGen</li>

                <li>Neo Electric</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e73 ">Appraisal Item</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e76 ">Model Year</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e79 "><a name="auto_tam_setup_custom_picklist_values__ul_dcq_s4h_tdc"><!-- --></a>
              <ul id="auto_tam_setup_custom_picklist_values__ul_dcq_s4h_tdc">
                <li>2022</li>

                <li>2023</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e73 ">Appraisal Item</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e76 ">Trim</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e79 "><a name="auto_tam_setup_custom_picklist_values__ul_tbk_v4h_tdc"><!-- --></a>
              <ul id="auto_tam_setup_custom_picklist_values__ul_tbk_v4h_tdc">
                <li>LXi</li>

                <li>VDi</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e73 ">Appraisal Item</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e76 ">Exterior Color</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e79 "><a name="auto_tam_setup_custom_picklist_values__ul_csc_kph_tdc"><!-- --></a>
              <ul id="auto_tam_setup_custom_picklist_values__ul_csc_kph_tdc">
                <li>Blue</li>

                <li>Red</li>

                <li>Silver</li>

                <li>Black</li>

                <li>White</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e73 ">Appraisal Item</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e76 ">Condition Type</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e79 "><a name="auto_tam_setup_custom_picklist_values__ul_kv3_mph_tdc"><!-- --></a>
              <ul id="auto_tam_setup_custom_picklist_values__ul_kv3_mph_tdc">
                <li>Fair</li>

                <li>Good</li>

                <li>Very Good</li>

                <li>Excellent</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e73 ">Appraisal Item</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e76 ">Ownership Type</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e79 "><a name="auto_tam_setup_custom_picklist_values__ul_tzy_nqh_tdc"><!-- --></a>
              <ul id="auto_tam_setup_custom_picklist_values__ul_tzy_nqh_tdc">
                <li>First Owner</li>

                <li>Second Owner</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e73 ">Appraisal Item Add On</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e76 ">Type</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e79 "><a name="auto_tam_setup_custom_picklist_values__ul_zdr_brh_tdc"><!-- --></a>
              <ul id="auto_tam_setup_custom_picklist_values__ul_zdr_brh_tdc">
                <li>Safety Accessory</li>

                <li>Interior Accessory</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e73 ">Appraisal Item Provider Valuation</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e76 ">Provider Name</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e79 "><a name="auto_tam_setup_custom_picklist_values__ul_eny_grh_tdc"><!-- --></a>
              <ul id="auto_tam_setup_custom_picklist_values__ul_eny_grh_tdc">
                <li>JD Power</li>

                <li>Kelly Blue Book (KBB)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e73 ">Appraisal Adjustment</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e76 ">Type</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d69388e79 "><a name="auto_tam_setup_custom_picklist_values__ul_ecv_jrh_tdc"><!-- --></a>
              <ul id="auto_tam_setup_custom_picklist_values__ul_ecv_jrh_tdc">
                <li>Markup</li>

                <li>Discount</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>