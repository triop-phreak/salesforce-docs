---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a34682cec2c71d75ae198709404b66e11e7773a159238b343d397e62f0e141a6
title: Set Up an Experience Site for Self-Service Video Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_virtual_care_set_up_an_experience_site_for_self_service_video_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_virtual_care_set_up_an_experience_site_for_self_service_video_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2167780567439c0ded1f7c0bf42b6aebe1f53ee636b033fd34076f0592f4f3e0
description: Create an Experience Cloud site with self-service appointment and video visit capabilities so that your customers can self-schedule their video appointments.
products:
  - Health
release: "264"
---
# Set Up an Experience Site for Self-Service Video Visits

Create an Experience Cloud site with self-service appointment and video visit capabilities so that your customers can self-schedule their video appointments.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d167722e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167722e66 ">To access Health Cloud objects on an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167722e66 ">Health Cloud for Experience Cloud Sites permission set license</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167722e66 "> To administer a Health Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167722e66 ">HealthCloud For Community permission set license</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167722e66 "> To administer Video Calls:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167722e66 ">Health Cloud Video Calls permission set</td>

          </tr>
        </tbody>
      </table>

Digital Experiences must be enabled to complete these steps.

1. From Setup, under **Digital Experiences**, click **All Sites**.
2. Click **Builder** next to an existing site or click **New** to create a site.
    1. Select a template and click **Get Started**.
    2. Enter the **Name**.
    3. Enter the **URL**.
    4. Click **Create**.
    5. Click **Builder**.
3. In the Builder navigation bar, click the dropdown next to the page name.
4. Click **New Page**.
    
    Use a **Standard** page with **Flexible Layout** and create four pages with these attributes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Page Name</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>URL</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>API Name</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Page Access</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Schedule Appointment</td><td class="slds-cell-wrap" style="vertical-align:top;">/schedule-appointment</td><td class="slds-cell-wrap" style="vertical-align:top;">Schedule_Appointment</td><td class="slds-cell-wrap" style="vertical-align:top;">Public</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">My Appointments</td><td class="slds-cell-wrap" style="vertical-align:top;">/my-appointments</td><td class="slds-cell-wrap" style="vertical-align:top;">My_Appointments</td><td class="slds-cell-wrap" style="vertical-align:top;">Site Default Setting:Requires Login</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">My Benefits</td><td class="slds-cell-wrap" style="vertical-align:top;">/my-benefits</td><td class="slds-cell-wrap" style="vertical-align:top;">My_Benefits</td><td class="slds-cell-wrap" style="vertical-align:top;">Public</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Video Visits</td><td class="slds-cell-wrap" style="vertical-align:top;">/videoCall</td><td class="slds-cell-wrap" style="vertical-align:top;">VideoCall</td><td class="slds-cell-wrap" style="vertical-align:top;">Public</td></tr></tbody></table>
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note The Builder appends the API name you enter with `__c` so that your API names use the appropriate format. For example, if you enter Schedule\_Appointment, the API name for the page is `Schedule_Appointment__c`.
5. Add the **OmniScript** component to the Schedule Appointment, My Appointments, and My Benefits pages and configure as shown in the tables.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Schedule Appointment OmniScript</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Value</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Type</td><td class="slds-cell-wrap" style="vertical-align:top;">healthCloudIAM</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">SubType</td><td class="slds-cell-wrap" style="vertical-align:top;">selfService</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Theme</td><td class="slds-cell-wrap" style="vertical-align:top;">lightning</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Display</td><td class="slds-cell-wrap" style="vertical-align:top;">Display OmniScript on page</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Button Variant</td><td class="slds-cell-wrap" style="vertical-align:top;">brand</td></tr></tbody></table>
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>My Appointment OmniScript</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Value</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Type</td><td class="slds-cell-wrap" style="vertical-align:top;">healthCloudIAM</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">SubType</td><td class="slds-cell-wrap" style="vertical-align:top;">myAppointments</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Theme</td><td class="slds-cell-wrap" style="vertical-align:top;">lightning</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Display</td><td class="slds-cell-wrap" style="vertical-align:top;">Display OmniScript on page</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Button Variant</td><td class="slds-cell-wrap" style="vertical-align:top;">brand</td></tr></tbody></table>
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>My Benefits OmniScript</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Value</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Type</td><td class="slds-cell-wrap" style="vertical-align:top;">healthCloudIAM</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">SubType</td><td class="slds-cell-wrap" style="vertical-align:top;">viewBenefits</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Theme</td><td class="slds-cell-wrap" style="vertical-align:top;">lightning</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Display</td><td class="slds-cell-wrap" style="vertical-align:top;">Display OmniScript on page</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Button Variant</td><td class="slds-cell-wrap" style="vertical-align:top;">brand</td></tr></tbody></table>
6. On the Video Visit page, add the **Video Call** component.
7. **Publish** the Experience site.
8. Navigate to the Administration Workspace and add profiles and permission sets.
    1. In Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
    2. Select **Workspaces** next to the patient’s Experience site.
    3. Click the Administration tile.
    4. Click **Members**.
    5. Add the System Administrator profiles to the **Selected Profiles**.
    6. Add the Health Cloud Admin, Health Cloud Permission Set License, and Health Cloud Standard permission sets to the **Selected Permission Sets**.
    7. **Save** your work.
9. On the Administration panel, click **Settings** and **Activate** the Experience site.

#### See Also

- [_Salesforce Help_: Experience Cloud](https://help.salesforce.com/s/articleView?id=experience.networks_overview.htm&type=5&language=en_US)
- [_Salesforce Help_: OmniStudio](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&type=5&language=en_US)