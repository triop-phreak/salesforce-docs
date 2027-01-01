---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c9ed385e4a910b6f777695eb09cf3545596d541cf8bbb482d073d27616bc6a1
title: Define Sharing Settings for Home Health Patients
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_patient_sharing_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_patient_sharing_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5af26066e130a01dc2b6be7c15437e53693af027b7e8d2db8b002994138e4e74
description: Give your patients access to the profile picture of their caregivers by defining sharing settings for the User object. When your patients access their Experience cloud site, they can view the picture along with the other home visit details such as visit date, time, and status.
products:
  - Health
release: "264"
---
# Define Sharing Settings for Home Health Patients

Give your patients access to the profile picture of their caregivers by defining sharing settings for the User object. When your patients access their Experience cloud site, they can view the picture along with the other home visit details such as visit date, time, and status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d234888e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d234888e63 ">To enable sharing settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d234888e63 ">
              <p style="margin-bottom:0;">Health Cloud Foundation Permission Set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Before you begin, go to Profiles to obtain the record ID of each profile you've set up for your Home Health caregivers. When you open a profile, you can find the record ID in your browser's URL.

1. From Setup, in the Quick Find box, enter Sharing Settings, then select **Sharing Settings**.
2. Create a sharing rule for customer portal users.
    1. Under User Sharing Rules, click **New**.
    2. Enter a label and rule name.
    3. Select the **Based on criteria** rule type.
    4. Specify the users whose data needs to be shared.
        
        Select **Profile ID** as Field, select **Equals** as Operator, and then enter the ID of the user profile for caregiver in the **Value** field.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note If you have set up multiple user profiles for care resources, add a criteria rule for each profile ID.
    5. Specify the users who get access to the data. Select **Public Groups** and **All Customer Portal Users**.
    6. Set **Read Only** as the default level of access.
    7. Save your changes.
3. Create a sharing rule for partner users.
    1. Under User Sharing Rules, click **New**.
    2. Enter a label and rule name.
    3. Select the **Based on criteria** rule type.
    4. Specify the users whose data needs to be shared.
        
        Select **Profile ID** as Field, **Equals** as Operator, and then enter the ID of the user profile for caregiver in the **Value** field.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note If you have set up multiple user profiles for care resources, add a criteria rule for each profile ID.
    5. Specify the users who get access to the data. Select **Public Groups** and **All Partner Users**.
    6. Set **Read Only** as the default level of access.
    7. Save your changes.

Your patients gain access to caregiver information when using the Experience cloud site.

#### See Also

- [_Salesforce Help_: Home Health Portal for Patients](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_patient.htm&type=5&language=en_US)
- [_Salesforce Help_: Sharing Settings](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&type=5&language=en_US)