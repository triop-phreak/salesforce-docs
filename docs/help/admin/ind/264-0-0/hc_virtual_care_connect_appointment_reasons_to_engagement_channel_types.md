---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55ecc116889a2644c46ed181e93afb051859a75a430161a5112643b096923a05
title: Connect Appointment Reasons to Engagement Channel Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_virtual_care_connect_appointment_reasons_to_engagement_channel_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_virtual_care_connect_appointment_reasons_to_engagement_channel_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c2c00c2f0e844b240a2dedd7fb916906f58be85b2242f02d9ac609b0ae22db8
description: Create engagement channels, such as in-person, video, and phone, that service resources can add to their shifts and work types. For self-service video appointment scheduling it’s necessary to create Engagement Channel Type records in addition to adding video to the Service Appointment default appointment.
products:
  - Health
release: "264"
---
# Connect Appointment Reasons to Engagement Channel Types

Create engagement channels, such as in-person, video, and phone, that service resources can add to their shifts and work types. For self-service video appointment scheduling it’s necessary to create Engagement Channel Type records in addition to adding video to the Service Appointment default appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the
                Customer Community or Customer Community Plus user license</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d146138e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146138e66 "> To administer Video Calls:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146138e66 ">Health Cloud Video Calls permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146138e66 "> To schedule appointments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146138e66 ">Health Cloud Appointment Management permission set</td>

          </tr>
        </tbody>
      </table>

1. Create a Video Engagement Channel Type
    1. From the App Launcher, click **Engagement Channel Types**
    2. Click **New**.
    3. Enter Video for Name.
    4. Choose Video for Contact Point Type.
    5. Select **Is Active**.
    6. Choose Video as Usage Type.
    7. Choose Video as Contact Point.
    8. **Save** your work.
2. Create Appointment Reason Engagement Channel Type junction record.
    1. From the App Launcher, click **Appointment Reason Engagement Channel Type**
    2. Click **New**.
    3. Enter Video for Name.
    4. Select an Appointment Reason for which you would like to offer a Video Visit.
    5. Select Video as the Engagement Channel Type.
    6. Select the Default Work Type associated with this appointment.
    7. It’s optional, but you can select a Work Type to use for Established Patients.
    8. **Save** your work.

#### See Also

- [_Salesforce Help_: Engagement Channels](https://help.salesforce.com/s/articleView?id=platform.ls_engagement_channels.htm&type=5&language=en_US)