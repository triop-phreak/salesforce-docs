---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c795c63e35d1ba1f9aec258790e05694a3337eface95b16f5b0482d8ac318d56
title: Schedule Visits with Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_schedule_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_schedule_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df7fec4fb46971f8b820774798f64252b0f42f23b85deefbafbfc573983303f8
description: Schedulers can schedule visits for their patients by using the New Home Visit button on the patient’s record page. You can schedule a start-of-care visit for an initial assessment, or a set of recurring visits in bulk for the service you’re providing.
products:
  - Health
release: "264"
---
# Schedule Visits with Home Health

Schedulers can schedule visits for their patients by using the New Home Visit button on the patient’s record page. You can schedule a start-of-care visit for an initial assessment, or a set of recurring visits in bulk for the service you’re providing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d205032e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d205032e63 ">To schedule visits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d205032e63 ">Manage Home Health</td>

          </tr>
        </tbody>
      </table>

The location of the user interface where you can schedule visits depends on how your Salesforce admin configures your org. If you can’t find the user interface, ask your Salesforce admin for help.

1. In the App Launcher, find and select **Home Health**.
2. Go to the **Accounts** tab and open the patient’s record page.
3. Click **New Home Visit**.
4. Select a visit type.
    
    If you select **Recurring Visit** and if the patient has an active member plan and an eligible coverage benefit for home visits, a message confirming the same appears.
5. Select a region.
6. Select the scheduling policy for the visit. If you don’t know which scheduling policy to use, ask your Salesforce admin for help.
7. Select the service request for the visit.
8. Select the skills required for the visit.
9. Indicate whether authorization is required for the visit.
10. Specify how you want to assign care resources to the visit.
    - Select **Auto** to assign resources per the scheduling policy and the scheduling job.
    - Select **Manual** to view a list of recommendations for care resources and available time intervals. You can then select the most suitable resource from the recommendation.
11. Click **Next**.
12. To use an address other than the default shipping address for the visit, do one of the following:
    - Select the required address from the list.
    - If you can't find the required address, select **Add New Address**, and enter the details. You can also save the new location as a contact point address for the patient.
13. Select the visit date and visit time.
    
    - If you know the specific scheduling time for the visit, select Exact Time Slot from the **Scheduling Preference** field and use the **Start Time** and **End Time** fields.
    - If you know the time slots that the patient is open to a visit, select Operating Hours from the **Scheduling Preference** field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note You can manually assign resources to recurring visits only if the Shift Preference is set to Operating Hours.
14. If you’re scheduling recurring visits, enter the number of recurring visits required in the **Visits Required** field.
15. If you’re scheduling recurring visits, specify how often the visits should recur.
    1. In the Visit Frequency field, select either **Daily**, **Weekly**, or **Monthly**.
    2. If you selected Daily, choose how many days apart the visit should repeat, and then specify either an end date or the number of occurrences.
    3. If you selected Weekly, choose how many weeks apart the visit should repeat. Select the days of the week for the visits, and then specify either an end date or the number of occurrences.
    4. If you selected Monthly, choose how many months apart the visit should repeat. Specify the date or a week and day of the month. Finally, specify either an end date or the number of occurrences.
16. Add instructions for the home visit.
    1. Select **Add visit instructions** and click **Next**.
    2. In Work Plan Template Details, search for and select the required work plan templates.
    3. In Work Step Details, review the list of steps for the selected templates.
    4. To add custom instructions, in Visit Instructions, select **Add Template**, and enter the template name and the visit instructions.
17. In the New Home Visit Summary page, review the visit details.
18. Depending on the type of resource assignment, do one of the following:
    - For auto assignment, click **Schedule Visits**.
        
        The visit assignment happens in the background and you receive an in-app notification when it’s done.
    - For manual assignment, click **Next**, and then review the visit details. Select a recommended option for care resource, and then click **Assign**.
        
        Home Health assigns the selected care resource to the home visit. You receive an in-app notification confirming the resource assignment.
        
        Note: If you close the New Home Visit window just before the manual scheduling is complete, the visit scheduling process fails and Home Health creates visits of Canceled status. You need to schedule the visits again.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note If your org has integrated Home Health with Integrated Care Management, you see the Associate Care Plans page after you schedule the visit.