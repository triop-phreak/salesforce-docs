---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc2556cbacaddf2a2555d27a600ac0b06bd56bed30139d4085600320625a8ab4
title: Map Your Communication Capping Activation Targets to Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_map_communication_capping__targets_parameters.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_map_communication_capping__targets_parameters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 059a9a681761b312ea7d87f1974a384db13d7bb8c899cab5c693b1fc44d19373
description: To apply communication capping to an activation target, you must map the targets to the parameters.
products:
  - Data 360
release: "264"
---
# Map Your Communication Capping Activation Targets to Parameters

To apply communication capping to an activation target, you must map the targets to the parameters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d195179e57">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195179e57 ">To create activation targets and use Communication
              Capping:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195179e57 ">
              <p>Any one of these permission sets:</p><a name="c360_a_map_communication_capping__targets_parameters__ul_jjg_cpm_d2c"><!-- --></a>
              <ul id="c360_a_map_communication_capping__targets_parameters__ul_jjg_cpm_d2c">
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, click **Activation Targets**.
2. Select the activation target.
3. In the Map Target to Parameters section, click **Add**.
4. Select the parameters such as channel, department, and city.
5. Click **Save**.

When you create the activation for communication capping activation targets, the mapped parameters are displayed in the Activation Summary.

After mapping the targets to parameters, create customer segments and activate them to the communication capping activation targets.