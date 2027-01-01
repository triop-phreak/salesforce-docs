---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01f4a40b7917a6ac72869ddf6f0954b657aa56d69c24e5fcc6bedbf1ff20ec2c
title: Create Work Types for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_create_work_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_create_work_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25d0727b034eda2a375a12c381b830450da34f60550439de6b4975b6050a0f6b
description: Chances are, your business performs the same tasks for multiple customers. Work types are templates that save you time and make it easier to standardize your field service work.
products:
  - Field Service
release: "264"
---
# Create Work Types for Field Service

Chances are, your business performs the same tasks for multiple customers. Work types are templates that save you time and make it easier to standardize your field service work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99202e53">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99202e53 ">To create work types:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99202e53 ">Create on work types</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99202e53 ">To apply work types to work orders or work order line
              items:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99202e53 ">Edit on work orders</td>
          </tr>
        </tbody>
      </table>

Before you start, make a list of the work types you want to create. For example, a heater installation company can create work types names Install Heater, Repair Heater, and Replace Heater. List the skills and parts required to complete each task, estimate how long that type of work takes to complete, and attach any knowledge articles to it such as specs or guidelines.

If the Field Service managed package is installed, use Guided Setup to quickly create your work types.

1. From the App Launcher, find and open the **Field Service Admin** app, and then click the **Field Service Settings** tab.
2. Click **Go to Guided Setup**. When you launch guided setup, your Field Service permission sets are scanned to make sure that they’re up-to-date. You see a message if you’re missing a necessary permission.
3. Click **Create Work Types and Skills**.
4. Enter a name to create a work type, and update the Name, Description, Due Date Offset, and Estimated Duration.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note Hover over each field’s info icon for help with filling it out.
5. Select **Auto-Create Service Appointment** to generate a child service appointment when a work order or work order line item is created from the work type.
6. Optionally, add [required skills](https://help.salesforce.com/s/articleView?id=service.fs_required_skills.htm&release=264.0.0&type=5 "Ensure that every field service appointment is assigned to a service resource with the right skills. Add skill requirements to work types, work orders, and work order line items so they can be checked against a service resource’s assigned skills.") to represent the expertise or certification needed to complete the work. You can add a skill level from the work type’s Skill Requirements related list, outside of Guided Setup.
7. To update additional [fields](https://help.salesforce.com/s/articleView?id=service.fs_work_type_fields.htm&release=264.0.0&type=5 "Work types have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.") and add supporting records, select a work type in the list and click **Open Work Type Record**.
    
    ![Guided Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_wt_guided_setup.png)
8. To apply a work type to a work order or work order line item, select the work type in the Work Type field on the record when creating it. When you add a work type, the record inherits settings from the work type.

If the managed package isn’t installed, create and manage work types from the Work Types tab.

- **[Guidelines for Creating Work Types for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_work_type_guidelines.htm&release=264.0.0&type=5)**  
    Work types help you standardize your field service processes. Learn about inherited work type settings, required skills and products, auto-created service appointments, and attaching knowledge articles.
- **[Create Skills for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_create_skills.htm&release=264.0.0&type=5)**  
    Assign skills to service resources to represent certifications or areas of expertise. Add skill requirements to work types, work orders, and work order line items to indicate the skills needed to complete the work.  If you select the Match Skill Level field in the Match Skills work rule, service appointments are only scheduled to service resources who have the same or higher skill level requirement.

#### See Also

- [Work Type Fields for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_work_type_fields.htm&release=264.0.0&type=5 "Work types have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.")
- [Add Required Skills to Work Orders or Work Types for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_required_skills.htm&release=264.0.0&type=5 "Ensure that every field service appointment is assigned to a service resource with the right skills. Add skill requirements to work types, work orders, and work order line items so they can be checked against a service resource’s assigned skills.")
- [Attach Knowledge Articles to Work Orders or Work Types](https://help.salesforce.com/s/articleView?id=service.fs_attach_articles.htm&release=264.0.0&type=5 "Interact with knowledge articles on Field Service work orders, work order line items, and work types.")
- [Track Required Inventory in Field Service](https://help.salesforce.com/s/articleView?id=service.fs_create_products_required.htm&release=264.0.0&type=5 "If a work order needs to be completed by a carpenter with a hand saw, don’t assign it to an electrician with a voltmeter! Add products required to work types, work orders, and work order line items to ensure that the assigned service resource arrives with the right equipment.")
- [_Trailhead_: Field Service Center Customization](https://trailhead.salesforce.com/content/learn/modules/field_service_center?trail_id=field_service)