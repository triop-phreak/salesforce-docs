---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0af4619ad6bec5257dd96db7c3714ffe60a60ad0bdfb627d483f92cf8fc65e6b
title: Turn on Field-Level Security for Time Slots
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_turn_on_field_level_security_for_the_time_slot_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_turn_on_field_level_security_for_the_time_slot_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7cf68bef30a8eb31fea11ae02f11ba3fde301c98959768efe548f47ce69a72a
description: Help users seamlessly search for slots by enabling the field-level security settings for the Maximum Appointment field in the Time Slot object. This setting is required for our internal APIs to fetch results for available slots.
products:
  - Life Sciences
release: "264"
---
# Turn on Field-Level Security for Time Slots

Help users seamlessly search for slots by enabling the field-level security settings for the Maximum Appointment field in the Time Slot object. This setting is required for our internal APIs to fetch results for available slots.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104884e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104884e66 ">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104884e66 ">
              <p>Manage Profiles and Permission Sets </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note You must enable the field-level security settings irrespective of whether you want to use the Shift object or Time Slot object to define availability of slots.

Explore the complete list of field-level security settings for Salesforce Scheduler objects [here](https://help.salesforce.com/s/articleView?id=platform.ls_fls_perm_checklist.htm&type=5&language=en_US).

1. From the object management settings for Time Slot, click **Fields & Relationships**.
2. Click **Maximum Appointments** and then select **Set Field-Level Security**.
3. Go to the profile you set up for Multi-Step Scheduling user and mark **Visible**.
4. Save your changes.

#### See Also

- [_Salesforce Help_: Field-Level Security (FLS) Permissions Checklist](https://help.salesforce.com/s/articleView?id=platform.ls_fls_perm_checklist.htm&type=5&language=en_US)