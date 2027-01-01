---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 097944f9d4a43049d3edb5113ea0a398b30f6d5c7cc4100b65d569827e749296
title: Schedule Dependent Visits with Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_schedule_dependent_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_schedule_dependent_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1035128826b6b737b6e5529ccd11251af5380aef0a15dbb27de69813be760cb0
description: Deliver timely and optimal care to your patients by staying on top of complex and dependent visits that require two care resources to cater to a patient at the same time. As a scheduler, you can use Home Health to easily create two dependent visits for a patient in a single go.
products:
  - Health
release: "264"
---
# Schedule Dependent Visits with Home Health

Deliver timely and optimal care to your patients by staying on top of complex and dependent visits that require two care resources to cater to a patient at the same time. As a scheduler, you can use Home Health to easily create two dependent visits for a patient in a single go.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d218863e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d218863e63 ">To schedule dependent visits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d218863e63 ">
              <p>Manage Home Health</p>
              <p style="margin-bottom:0;">Field Service Integration</p>
            </td>

          </tr>
        </tbody>
      </table>

When a patient requires multiple services during a single visit, you can assign different care resources with the respective skills to provide those services. Home Health saves time and facilitates effortless scheduling of such dependent visits by working in the background to determine the number of care resources and skills required for a patient’s service request. Accordingly, Home Health schedules either a single visit or two dependent visits for the same start time and assigns care resources matching the required skills.

The location of the user interface where you can schedule visits depends on how your Salesforce admin configures your org. If you can’t find the user interface, ask your Salesforce admin for help.

1. In the App Launcher, find and select **Home Health**.
2. Go to the **Accounts** tab and open the patient’s record page.
3. Click **New Home Visit**.
4. Select a visit type.
    
    If you select **Recurring Visit**, a message confirms if the patient has an active member plan and an eligible coverage benefit for home visits.
5. Select a region.
6. Select the scheduling policy for the visit. If you don’t know which scheduling policy to use, ask your Salesforce admin for help.
7. Select the service request for the visit and ensure it’s associated with two work types.
    
    Home Health auto-populates the care resource count and skills.
8. Select additional skills required for the first and second care resource.
9. Indicate whether authorization is required for the visit.
10. Click **Next**.
11. To use an address other than the default shipping address for the visit, do one of the following:
    - Select the required address from the list.
    - If you can't find the required address, select **Add New Address**, and enter the details. You can also save the new location as a contact point address for the patient.
12. Select the visit date and visit time.
    - If you know when to schedule the visit, select **Specific Time** from the Scheduling Preference field and use the Start Time and End Time fields.
    - If you only know the time slots when the patient is open to visits, select **Available Hours** from the Scheduling Preference field.
13. If you’re scheduling recurring visits, specify how often the visits should recur.
    1. In the Visit Frequency field, select either **Daily**, **Weekly**, or **Monthly**.
    2. If you selected Daily, choose how many days apart the visit should repeat, and then specify either an end date or the number of occurrences.
    3. If you selected Weekly, choose how many weeks apart the visit should repeat. Select the days of the week for the visits, and then specify either an end date or the number of occurrences.
    4. If you selected Monthly, choose how many months apart the visit should repeat. Specify a date or a week and day of the month. Finally, specify either an end date or the number of occurrences.
14. Add instructions for the home visits.
    1. Select **Add visit instructions** and click **Next**.
        
        The page to add the primary visit instructions appears.
    2. In Work Plan Template Details, search for and select the required work plan templates.
    3. In Work Step Details, review the list of steps for the selected templates.
    4. To add custom instructions, in Visit Instructions, select **Add Template**, and enter the template name and the visit instructions.
    5. Click **Next**.
        
        The page to add the related visit instructions appears.
    6. Repeat the above steps to add instructions for the related visit and click **Next**.
15. In the New Home Visit Summary page, review the visit details, and click **Schedule Visits**.

Home Health schedules the dependent visits and assigns the care resources in the background, and then notifies you when this is done.

#### See Also

- [_Salesforce Help_: Set Up Dependent Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_set_up_dependent_visits.htm&type=5&language=en_US)
- [_Salesforce Help_: Create a Custom Notification for Dependent Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_custom_notification.htm&type=5&language=en_US)
- [_Salesforce Help_: Clone and Activate the Create Home Visit Dependency Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_dependent_visit_flow.htm&type=5&language=en_US)