---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0606f1db721521a6006a67dce2e633902abf018294e695eb4346b1ae7a3129b
title: Create Procedure Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sa_deep_clone_create_procedure_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sa_deep_clone_create_procedure_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09a95fdf2bf8b4b6e828c6b0bdc3d074006e0a77cc2c1338f31fa0d121fc3daa
description: Use the procedure plan definition to determine the correct context definition and mapping required for the deep clone.
products:
  - Manufacturing
release: "264"
---
# Create Procedure Plan

Use the procedure plan definition to determine the correct context definition and mapping required for the deep clone.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70192e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70192e69 ">To create and update procedure plan definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70192e69 ">
              <p style="margin-bottom:0;">Procedure Plan Access</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, extend the SalesAgreement Deep Clone context definition, map your entity to the new context definition, and activate the context definition.

1. Create a custom procedure plan definition.
    1. From Setup, in the Quick Find box, enter Procedure Plan Definitions, and then select it.
    2. Create a procedure plan definition by entering a title and a developer name.
    3. Select Deep Clone as the process type.
    4. Select the object that you want to submit as the primary object. For example, sales agreement.
    5. Select the custom context definition that you created from the Deep Clone.
    6. Save your work.
2. Update and activate the procedure plan definition.
    1. Open the procedure plan definition.
    2. Select a value for the read context mapping.
    3. Select the same value for the save context mapping.
    4. Save the plan definition.
    5. Activate the procedure plan definition.