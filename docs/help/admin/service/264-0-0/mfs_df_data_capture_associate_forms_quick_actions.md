---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7140ffcee6a834bfd645029454f9b10715992d5fde91be781e0c27fd5bf353d8
title: Associate Discovery Framework-Based Data Capture Forms with an Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_df_data_capture_associate_forms_quick_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_df_data_capture_associate_forms_quick_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e0d9dbb7fcc6c0fbc2a5ba4ae456b2ecdf8c088983b912a6b291b9d9f5966d0
description: Use custom quick actions to attach Discovery Framework-based data capture forms to any object. This action makes it easier for your users to launch and complete forms directly from Salesforce record pages.
products:
  - Field Service
release: "264"
---
# Associate Discovery Framework-Based Data Capture Forms with an Object

Use custom quick actions to attach Discovery Framework-based data capture forms to any object. This action makes it easier for your users to launch and complete forms directly from Salesforce record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Field Service, Discovery Framework, Discovery Framework Import or Export, and Discovery Framework Data Capture Flow are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109056e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109056e77 ">To create custom quick actions and to customize action layouts and page
              layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109056e77 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109056e77 ">To view page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109056e77 ">View Setup</td>

          </tr>
        </tbody>
      </table>

By associating Discovery Framework-based data capture forms with any object by using custom quick actions, you can significantly reduce setup time. However, these quick actions aren't available on the Field Service mobile app. In the Field Service mobile app, you can launch the forms only from work order, work order line item, or service appointment records. For more information, see [Associate Discovery Framework-Based Data Capture Forms with Service Appointments](https://help.salesforce.com/s/articleView?id=service.mfs_df_data_capture_associate_forms.htm&amptype=5&language=en_US). If users launch the forms on Salesforce record pages, they can’t use the offline capabilities offered by the Field Service mobile app. This means your users can’t access the forms in areas with poor or no internet connectivity.

1. From the object management settings of your target object, click **Buttons, Links, and Actions**.
2. Click **New Action**.
3. Select the action type as flow.
4. For the Flow field, select the Discovery Framework Data Capture flow that you want to launch with the quick action.
5. Enter a label for the quick action.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note Users see the specified text for the label as the action name on the record page. The quick action appears only on the record pages in Salesforce but not on the Field Service mobile app.
    
    Here's a sample custom quick action.
    
    ![Create custom quick action to launch discovery framework data capture form](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_df_data_capture_create_quick_action.png)
6. Save your changes.
7. From the object management settings of your target object, click **Page Layouts**.
8. Select the required page layout.
9. On the object page layout, select the **Mobile & Lightning Actions** category.
    
    The Mobile & Lightning Actions category contains all available types of actions for the object, including quick actions, Lightning component actions, and standard and custom buttons. Actions in this section appear in the action bar and action menu in various areas of Lightning Experience.
10. Find the quick action that you created earlier, and then drag the action onto the Salesforce Mobile and Lightning Experience Actions section of the object page layout.
11. Save your changes.

After you add the quick action to a page layout, your users can launch the form from the page-level action menu on the record page.

![Launch discovery framework data capture from from quick action on salesforce record page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_df_data_capture_launch_action.png)