---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06d2283e74e718dc0bb1ef7f736291cdff13699043da18816ef7f17c5f1e0271
title: Set Up a Service Territory Work Type For Advanced Therapy Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_set_up_a_service_territory_work_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_a_service_territory_work_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4a8dd65ee603ea3d45ca24295b36fe9d04c21ed63fa5ad56ac3bb4da5938417
description: To indicate that slots are published (available for booking) for particular work procedure steps, configure a relationship between service territories and work types performed at the service territories.
products:
  - Life Sciences
release: "264"
---
# Set Up a Service Territory Work Type For Advanced Therapy Management

To indicate that slots are published (available for booking) for particular work procedure steps, configure a relationship between service territories and work types performed at the service territories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d199219e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199219e66 ">To access Multi-Step Scheduling features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199219e66 ">
              <p>Multi-Step Scheduling permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Multi-Step Scheduling
                features</p>
            </td>

          </tr>
        </tbody>
      </table>

Slots are published when you create records in the Shift object for the selected service territory and work type. For instance, if shifts have been created for the medical staff for apheresis work type at an apheresis center, you can create a service territory work type and indicate that slots have been published.

1. From the App Launcher, find and select **Service Territories**.
2. Select the appropriate Service Territory record.
3. In the Related tab, Under Service Territory Work Type, click **New**.
4. Add a work type. For example, add Apheresis CGT.
5. The associated service territory where you want to publish slots is preselected. In our example, Goodly Healthification Apheresis Center.
6. If there are Shift records for the service resource assigned to the service territory, select **Slot Published**.
    
    ![A service territory work type record with service territory, work type, and a checkbox for Slot Published field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/admin_advanced_therapy_management_service_territory_work_type.png)
7. Save your changes