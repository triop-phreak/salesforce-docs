---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2264062e3cdd192d2f260a55a1f6e260a5938f379d5b3467b145a3f79a2d705
title: Manage Visualforce Custom Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/pages_custom_components_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.pages_custom_components_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d065195e517fbb1a860b1934a04b50276245fc9b7f7be6fed68a19180275321
description: After creating custom components, you can view, edit and delete them.
products:
  - Salesforce Platform
release: "264"
---
# Manage Visualforce Custom Components

After creating custom components, you can view, edit and delete them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11366e82">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11366e82 ">To create and edit custom components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11366e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

From Setup, enter Components in the Quick Find box, then select **Visualforce Components** to display the Components list page, which shows the list of custom components defined for your organization. From this page you can:

- Click **New** to [define a new custom component](https://help.salesforce.com/s/articleView?id=platform.pages_custom_components_create.htm&release=264.0.0&type=5 "Visualforce components are small, reusable pieces of functionality—think widgets, panels, user interface elements, that kind of thing—that you use in Visualforce page markup. You can use standard Visualforce components, and create your own custom components.").
- Click a custom component name to [display detailed information about the component](https://help.salesforce.com/s/articleView?id=platform.pages_custom_components_edit.htm&release=264.0.0&type=5 "A custom component encapsulates a common design pattern that can be reused in one or more Visualforce pages.").
- Click **Edit** to [modify a component's name or markup](https://help.salesforce.com/s/articleView?id=platform.pages_custom_components_edit.htm&release=264.0.0&type=5 "A custom component encapsulates a common design pattern that can be reused in one or more Visualforce pages.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)
    
    Note A ![Managed - Installed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/icoManagedInstalled.gif) icon indicates that a Visualforce custom component is in an installed managed package. You can’t edit or delete a Visualforce custom component in a managed package. A ![Managed - Deleted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/icoManagedDeleted.png) icon indicates that a Visualforce custom component in a previously released managed package will be deleted on the next package upload. You can choose to undelete the Visualforce custom component through the package detail page.
- Click **Del** to remove a custom component from your organization.

The namespace prefix is added to Apex classes and triggers, Visualforce components and pages, brand templates, folders, s-controls, static resources, web links, and custom report types if they are included in a managed package. However, if you don't have customize application permissions, the namespace prefix field is not displayed for brand templates, folders, and custom report types.