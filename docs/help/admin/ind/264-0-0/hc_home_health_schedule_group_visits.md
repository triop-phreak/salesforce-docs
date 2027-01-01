---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 710350bf2968f4e86e9443d3cdfde1c69040cdccaaa573119ff79a02de1070dd
title: Schedule Group Visits with Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_schedule_group_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_schedule_group_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c6620b241754c33b4ee9effac35cf8d7058065be75f59cd77131b419adb9186
description: As a scheduler, you can simplify the scheduling process and provide better tracking by creating a group visit for multiple patients in nearby locations and with similar health conditions. Home Health bundles patient visits into a single group visit and assigns a single care resource to the group visit.
products:
  - Health
release: "264"
---
# Schedule Group Visits with Home Health

As a scheduler, you can simplify the scheduling process and provide better tracking by creating a group visit for multiple patients in nearby locations and with similar health conditions. Home Health bundles patient visits into a single group visit and assigns a single care resource to the group visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d202350e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d202350e63 ">To schedule group visits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d202350e63 ">
              <p style="margin-bottom:0;">Manage Home Health</p>
            </td>

          </tr>
        </tbody>
      </table>

Group visits are more appropriate for common care facilities such as an elderly care home. A single care resource caters and provides a common service such as preventive care, physiotherapy, or a holistic checkup to all the patients in the group. Group visits help to improve patient experience and reduce costs for several health conditions. Care resources also save travel time and have the flexibility to handle the visits in any sequence.

1. In the App Launcher, find and select **Home Health**.
2. Go to the **Group Visit** tab.
3. Select a care service type and service region, and click **Search**.
    
    Home Health lists the patients matching the selected criteria.
4. Select the required patient records and click **Schedule Visit**.
    
    You can select up to 30 patient records.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note You can add a patient only once to a group visit. If a patient has multiple clinical service requests, select only the row with the required clinical service request.
5. Enter the address for the group visit.
6. Select a visit type.
7. Select a care resource service region.
8. Select the scheduling policy and appointment bundling policy for the group visit. If you don’t know which policies to use, ask your Salesforce admin for help.
9. Select additional skills required for the care resource.
10. Indicate whether authorization is required for the visit.
11. Click **Next**.
12. Select the date and time of the group visit.
    - If you know when to schedule the visit, select **Specific Time** from the Scheduling Preference field and use the Start Time and End Time fields.
    - If you only know the time slots when the patient group is open to visits, select **Available Hours** from the Scheduling Preference field.
13. If you’re scheduling recurring visits, enter the number of recurring visits required in the Visits Required field and specify how often the visits should recur.
    1. In the Visit Frequency field, select either **Every Day** or **Days of the Week**.
    2. If you selected Days of the Week, then select the days you want the visits to recur.
14. Click **Next**, and then click **Finish**.

Home Health creates the individual patient visits, bundles them into a group visit, and schedules the group visit. Care resource assignment happens in the background and Home Health notifies you when this is done.

#### See Also

- [_Salesforce Help_: Create a Bundle Policy for Group Visits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_bundle_policy.htm&type=5&language=en_US)