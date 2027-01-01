---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36a1b1b0689c609338a2224ec7bbcbbc1d59ca61ab18613489ffb2c1bb6fc842
title: Create Custom Appointment List Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_appointment_list_filters_custom.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_appointment_list_filters_custom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 833ed4d0ff88649f33b795ce3b66f3ffc5180afd15cdf2042fc0a9379ca2a58c
description: Create custom filters in Field Service to control which appointments appear in the Classic Dispatch Console service appointment list. Base your filters on service appointment fields and add custom logic. Dispatchers can create private filters or share them with others.
products:
  - Field Service
release: "264"
---
# Create Custom Appointment List Filters

Create custom filters in Field Service to control which appointments appear in the Classic Dispatch Console service appointment list. Base your filters on service appointment fields and add custom logic. Dispatchers can create private filters or share them with others.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d133063e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133063e72 ">To configure the Field Service managed package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133063e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133063e72 ">To assign a permission set license:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133063e72 ">Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133063e72 ">To create a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133063e72 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133063e72 ">To create, edit, and delete custom filters:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133063e72 ">
              <p>Field Service Dispatcher or Field Service Admin custom permission
                sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create Filter custom permission</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133063e72 ">To share personal custom filters and edit and hide public custom filters:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133063e72 ">
              <p>Field Service Dispatcher or Field Service Admin custom permission
                sets</p>
              <p>AND</p>
              <p>Create Filter custom permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Publish Filter
                custom permission</p>
            </td>

          </tr>
        </tbody>
      </table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

1. From the App Launcher, find and open the **Field Service Admin** app, and then click the **Field Service Settings** tab. Click **Dispatcher Console UI** and select **Enable Custom Filters**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note The custom filters feature replaces the appointment list’s original custom list view functionality. Enabling custom filters removes any existing custom list views.
2. To open the Classic Dispatch Console, from the App Launcher, find and open the **Field Service** app.
3. To the right of the filter dropdown menu, click the **Manage Filters** icon and select **New**.
    
    ![Manage Filters Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_manage_filters_icon.png)
4. Add a filter name and description.
5. Choose whether the filter displays appointments based on the number of days before and after the horizon date, or appointments currently shown on the Gantt (similar to the Gantt standard filter).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note The horizon date related to the selected date properties and the Earliest Start Permitted, Due Date, Arrival Window Start, Arrival Window End, Scheduled Start, and Scheduled End fields.
    
    - Standard filters let you set the scheduling window limit and the number of days up to and including the selected horizon date. The default value is 14 days.
    - Custom filters let you specify how many days to display before and after the horizon date.
6. Add criteria to your filter.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note The Gantt Filter field set on the service appointment object controls which fields are shown. Only standard and custom service appointment fields, including picklists, are supported on the service appointment object, picklist values of other objects aren't supported. Multi-select picklist fields aren’t supported.
7. To filter appointments that are causing rule violations, add the Rule Violations criteria to your filter. To exclude rule violators, add Rule Violations Equals False. To include rule violators, add Rule Violations Equals True.
8. Adjust [filter logic](https://help.salesforce.com/s/articleView?id=analytics.filter_logic.htm&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note To dynamically consider date and time fields, use formula fields. For example, Due date in 2 days Equals True.
9. Under Fields to Display, select fields to show in the appointment list when the filter is applied.
10. To publish or share your filter, select **Make this filter available for all users**.
    
    When a custom filter is made public, it’s shared with the All Internal Users public group.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note When you select this option, your custom filter isn’t shared with Experience Cloud site users. To share custom filters with Experience Cloud site users, create other sharing rules for them.
11. Click **Save**. The filter is created and the appointments are displayed. The filter appears in the filter list in the Custom Filters section.
12. To edit a selected filter, click the **Manage Filters** icon and select **Edit**.
13. To hide a public custom filter, click the **Manage Filters** icon and select **Hide**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note Admins can expose hidden filters by editing the custom filter record itself and setting Hidden to false.

Considerations

- The maximum number of days before and after the horizon date is 30 days.
- To avoid performance issues, we recommend keeping the number of fields on the Gantt Filter page layout below 15.
- All users have access to the standard filters provided with the managed package, but you can hide them. Remove the appropriate custom permission from the user profile or assigned permission set. The All Service Appointments list can’t be hidden and is always available in the Classic Dispatch Console service appointment list.
- If only certain users need access to a custom filter, share the custom filter record with the public group or users. For example, if only San Francisco dispatchers need access to the “Bay Area Emergency Work” custom filter, create a private custom filter. Then, share “Bay Area Emergency Work” with the San Francisco public group using standard sharing.

#### See Also

- [Filter the Gantt in Field Service](https://help.salesforce.com/s/articleView?id=service.pfs_filter.htm&release=264.0.0&type=5 "Customize the Gantt’s contents by filtering it based on service resource settings, skills, utilization, hours, and other features.")
- [Filter the Field Service Gantt by Service Territory](https://help.salesforce.com/s/articleView?id=service.pfs_territory.htm&release=264.0.0&type=5 "The Gantt territory filter controls which appointments are shown in the Gantt and appointment list. In a field service operation with numerous service territories, the faster you can control which territories are shown, the better!")