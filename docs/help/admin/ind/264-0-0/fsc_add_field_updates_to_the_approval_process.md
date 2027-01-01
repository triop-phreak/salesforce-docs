---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe4e678bd2f134b01310f0f86ecb685aca763e52d797b64d493a324827a871d6
title: Add Field Updates to the Approval Process for Onboarding
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_add_field_updates_to_the_approval_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_add_field_updates_to_the_approval_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a53202d5bdf41aee6f4c02ce20e34f0cc6bfe6deeb8dba7e8c1170a296e82d7
description: Field updates change the selected field after the approval process is complete. You can add field updates for Final Approval Actions and Final Rejection Actions.
products:
  - Financial Services
release: "264"
---
# Add Field Updates to the Approval Process for Onboarding

Field updates change the selected field after the approval process is complete. You can add field updates for Final Approval Actions and Final Rejection Actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66298e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66298e66 ">To add field updates: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66298e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. To add a field update for the Final Approval action,
    1. Under the Final Approval Actions, click **Add New**, and then select **Field Update**.
    2. Enter a name for the field update.
        
        For example, Party Profile to Reviewed.
    3. From the Field to Update dropdown list, select **Stage**.
    4. Under Specify New Field Value, select **A specific value** and select **Approved**.
    5. Save your changes.
2. To add a field update for the Final Rejection action,
    1. Under the Final Rejection Actions, click **Add New**, and then select **Field Update**.
    2. Enter a name for the field update.
        
        For example, Party Profile to Rejected.
    3. From the Field to Update dropdown list, select **Stage**.
    4. Under Specify New Field Value, select **A specific value** and select **Rejected**.
    5. Save your changes.