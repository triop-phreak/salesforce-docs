---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72956b23ee49ba86734e9b29a272c3f5de3dea19d7f7105ebf784908a31ed7e7
title: Add Internal Users as Visitors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_add_visitors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_add_visitors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23110ffb9cf9db9d5e8fded7e0853d861cf3f10971b733dcdc840d8ace6a5990
description: Configure the visitors feature so that field reps can record internal colleagues who participate in visits and automatically share visit data with them.
products:
  - Life Sciences
release: "264"
---
# Add Internal Users as Visitors

Configure the visitors feature so that field reps can record internal colleagues who participate in visits and automatically share visit data with them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: Lightning Experience</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d54447e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54447e73 ">Modify page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54447e73 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54447e73 ">Access the Admin Console to configure visitor settings, activate trigger handlers, and
              generate the metadata cache:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54447e73 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before adding users as visitors, verify that they’re set up in your Salesforce org.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important To assign other users as visitors, add them from the visit record page by using the Related List - Life Sciences component. The component uses the logAVisitVisitorPicker action handler to create visitor records in system context without requiring field users to have read access to the user object. Don't use the standard Visitors related list on the visit page layout because it creates the visitor record in the context of the logged-in user.

1. From the object management settings for visits, go to **Lightning Record Pages**.
2. Edit the relevant visit record page.
3. Drag the **Related List - Life Sciences** component on the page, typically in the Related tab section.
4. In the component properties, set these values.
    
      
    | Property | Value | Notes |
    | --- | --- | --- |
    | Object API Name | Visitor | None. |
    | Field Set API Name | lsc4ce\_\_RelatedList | The `lsc4ce__RelatedList` field set controls which columns appear. To customize the visible fields, from the object management settings for visitors, go to **Field Sets**. |
    | Label API Name | {$Label.lsc4ce\_\_Global\_Visitors} | None |
    | Icon | standard:visits | None |
    | Action Handler API Name | Leave blank. | None |
    | Where Clause | VisitId = '{recordId}' | The Where Clause `VisitId = '{recordId}'` filters the list to the visitors that belong to the current visit. |
    | New Action Handler API Name | logAVisitVisitorPicker | The logAVisitVisitorPicker new action handler creates visitors in system context so that field users can assign other users. |
    | New Action Record Types | Leave blank. | None |
    | Relationship Field API Name | Leave blank. | None |
    | View All Component API Name | Leave blank. | None |
5. Save the page, and then activate it for the appropriate profiles and apps.
6. From the App Launcher, find and select **Life Sciences Commercial**.
7. Select **Admin Console**, and then select **Visit Administration**.
8. Select **Visit Settings**.
9. In **User Profiles Available in Visitor Search** in the Visitor Settings section, select the profiles for users you want to add as visitors, and then save.
    
    The direct manager of the field user always appears at the top of search results.
10. Return to the Admin Console and select **Trigger Handler Administration**.
11. Activate the **VisitorShareHandler** and **VisitorLockHandler**trigger handlers.
    
    Object lock handlers apply only to the desktop site. For the mobile app, this logic is built in.
12. Generate the metadata cache. See [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.").

#### See Also

- [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.")
- [Trigger Handlers by Object](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object.")