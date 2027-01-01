---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86838a4b221c1b6b8ff949563246e0017d3257c87c745b057db9a3f2c9e08c5a
title: Enable Medication Management and Assign Permissions to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_medication_management_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_medication_management_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f460e8ece5aabaf8317b6aeb753b8ef5439d7ecdca6776444a2cb16e74b08abf
description: Enable Medication Management and assign the required permission sets so that providers and care coordinators can perform reconciliations of their patients’ medication regimen and medication therapy reviews.
products:
  - Health
release: "264"
---
# Enable Medication Management and Assign Permissions to Users

Enable Medication Management and assign the required permission sets so that providers and care coordinators can perform reconciliations of their patients’ medication regimen and medication therapy reviews.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63131e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63131e64 ">To enable Medication Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63131e64 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63131e64 ">To assign permission sets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63131e64 ">
              <ul>
                <li>Assign Permission Sets</li>

                <li>View Setup and Configuration</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

**Prerequisite:** Ensure that the FHIR R4-aligned Clinical data model is enabled. To learn more, see [Clinical Data Model](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_clinical_data_model.htm).

1. From Setup, in the Quick Find box, enter Medication Management and Medication Review Settings, and then select **Medication Management and Medication Review Settings**.
2. Select the checkbox to acknowledge the Medication Management terms of use, and then set Medication Management to **Enabled**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Enable Medication Review before enabling Medication Management.
3. Set To-Do Lists to **Enabled**.
    
    This setting enables the Care Plan, Care Plan Activity, Care Plan Template, and Action Plan Template Assignment objects and lets your users assign to-do lists to their patients during comprehensive medication reviews.
4. Depending on your organization’s needs:
    1. Assign the Medication Reconciliation for Medication Management permission set to your users to give them access to Medication Reconciliation.
    2. Assign the Medication Therapy Review for Medication Management permission set to your users to give them access to Medication Therapy Management.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note To make sure Medication Reconciliation works smoothly, don't revoke the default Create, Read, Update, and Delete access on the Medication Reconciliation object.

Now that you’ve enabled Medication Management and assigned the necessary permissions, add the Lightning component to the relevant pages for your providers and care coordinators to use.