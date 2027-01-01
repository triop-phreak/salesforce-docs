---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e961f1b32d01c8b125896320ab713f3d863bfc5482966f448246e143381392d1
title: Features and Permissions for Dynamic Assessments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_dynamic_assessments_perms_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_dynamic_assessments_perms_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 822028ac8dda574c402bf42c8ee5c11b062206c0f67211fcf94cb58a3096c6c1
description: Enable certain features and assign the permissions required to use dynamic assessments.
products:
  - Automotive
release: "264"
---
# Features and Permissions for Dynamic Assessments

Enable certain features and assign the permissions required to use dynamic assessments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To enable the features, an admin must have the Automotive Foundation User permission set and the System Administrator profile. You can enable these features from Setup > Feature Settings > Discovery Framework > General Settings.

- Discovery Framework
- Enhanced Options
- Import or Export
- Sample Templates

Assign permission sets to user profiles based on what their roles are.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43229e90">Inspection Template</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43229e93">Features</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43229e96">Permission Sets</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Inspection Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d43229e90 ">Pre-Delivery Inspection</td>

          <td data-label="Features" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d43229e93 "><a name="auto_dynamic_assessments_perms_features__ul_l2j_vqp_ffc"><!-- --></a>
            <ul id="auto_dynamic_assessments_perms_features__ul_l2j_vqp_ffc">
              <li>Feature Permission: <a name="auto_dynamic_assessments_perms_features__ul_m2j_vqp_ffc"><!-- --></a>
                <ul id="auto_dynamic_assessments_perms_features__ul_m2j_vqp_ffc">
                  <li>Setup &gt; Feature Settings &gt; Automotive Settings &gt; Automotive</li>

                </ul>
              </li>

            </ul>
          </td>

          <td data-label="Permission Sets" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d43229e96 "><a name="auto_dynamic_assessments_perms_features__ul_hdl_nzm_gfc"><!-- --></a>
            <ul id="auto_dynamic_assessments_perms_features__ul_hdl_nzm_gfc">
              <li>Automotive Foundation User permission set</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Inspection Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d43229e90 ">Vehicle Service Inspection</td>

        </tr>
        <tr class="">
          <td data-label="Inspection Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d43229e90 ">Asset Service Inspection</td>

        </tr>
        <tr class="">
          <td data-label="Inspection Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d43229e90 ">Vehicle Appraisal Inspection</td>

          <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d43229e93 "><a name="auto_dynamic_assessments_perms_features__ul_kpb_wqp_ffc"><!-- --></a>
            <ul id="auto_dynamic_assessments_perms_features__ul_kpb_wqp_ffc">
              <li>Feature Permissions: <a name="auto_dynamic_assessments_perms_features__ul_lpb_wqp_ffc"><!-- --></a>
                <ul id="auto_dynamic_assessments_perms_features__ul_lpb_wqp_ffc">
                  <li>Setup&gt; Feature Settings &gt; Automotive Settings &gt; Automotive</li>

                  <li>Setup &gt; Feature Settings &gt; Appraisal Management Settings &gt; Appraisal
                    Management</li>

                  <li>Setup &gt; Feature Settings &gt; Appraisal Management Settings &gt; Automotive
                    Components for Appraisal Management</li>

                </ul>
              </li>

            </ul>
          </td>

          <td data-label="Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d43229e96 "><a name="auto_dynamic_assessments_perms_features__ul_vxn_pzm_gfc"><!-- --></a>
            <ul id="auto_dynamic_assessments_perms_features__ul_vxn_pzm_gfc">
              <li>Automotive Foundation User permission set</li>

              <li>Manage Appraisals and Valuations user permission</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>