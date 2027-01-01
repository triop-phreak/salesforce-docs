---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a37540b64beede08c5e36a2a7ee78b2d477a3834ddb95fb7bac8ab88a4dd094
title: Change the Fields That Appear on Service Resource Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_change_the_fields_that_appear_on_the_service_resource_cards.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_change_the_fields_that_appear_on_the_service_resource_cards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b524d38b1053612b5836ea9851b1ebc6e13839a4c5907ea2cdc137aa70811ae
description: Modify the compact layout to change the fields that appear on the service resource cards when users create a service appointment.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Change the Fields That Appear on Service Resource Cards

Modify the compact layout to change the fields that appear on the service resource cards when users create a service appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25024e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25024e66 ">To view compact layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25024e66 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25024e66 ">To customize compact layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25024e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Salesforce Scheduler uses the compact layout of the service resource for screens that use the Select Service Resources, Select Service Resource and Service Appointment Time, and Service Resource Availability components.

![A service resource card with four fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_change_the_fields_that_appear_on_service_resource_cards.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note The Select Service Resource component doesn't use the compact layout.

You can't change the first (Name) and last (Last Service Appointment) fields that appear on service appointment cards.

You can modify the compact layout to show one or two fields between the first and last fields.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_important.png)

Important The compact layout uses two fields to show the Created By information. The first field shows who created the service resource and the second field shows the date of creation of the record. The compact layout uses two fields show the Last Modified By information as well.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note

- The Name field appears by default. Even if you select the Name field in the compact layout, Salesforce Scheduler ignores the selection and shows the field only one time.
- The date fields use Epoch time. That is, they show the difference, in milliseconds, between when the action is performed and the midnight of January 1, 1970 UTC. For example, Created Date shows the difference, in milliseconds, between when a record is created and the midnight of January 1, 1970 UTC.

To learn about factors that affect the service resource image, see the [Guest users cannot access the SmallPhotoURL field once Communities are enabled in an org](https://help.salesforce.com/s/articleView?id=000337455&type=1&language=en_US) knowledge article.

1. From the object management settings for the service resource, go to Compact Layouts.
2. Select the primary compact layout, and then click **Edit**.
3. In the Select Compact Layout Fields section, add or remove fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note When you select more than two fields, Salesforce Scheduler shows only the last two fields that a user has access to.
4. Save your changes.

#### See Also

- [_Knowledge Article_: Guest users cannot access the SmallPhotoURL field once Communities are enabled in an org](https://help.salesforce.com/s/articleView?id=000337455&type=1&language=en_US)