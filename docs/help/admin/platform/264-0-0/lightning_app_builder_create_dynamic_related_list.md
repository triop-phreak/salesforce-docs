---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e8bdee51fea1816ed798de0f8843d5c6939beb65cda8a08ffb61b5c1d326a66
title: Create Dynamic Related Lists in Lightning App Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/lightning_app_builder_create_dynamic_related_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_create_dynamic_related_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8baddf93b28f4c4de64ca8c50a1de339cce6240bacd248895432a691abdbd1ab
description: With dynamic related lists, you can add flexibility and control to related lists on your record pages. Add, customize, and filter related lists in the Lightning App Builder instead of in the page layout editor. To help your users see the most relevant records, set up two or more dynamic related lists with different filters on the same object.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create Dynamic Related Lists in Lightning App Builder

With dynamic related lists, you can add flexibility and control to related lists on your record pages. Add, customize, and filter related lists in the Lightning App Builder instead of in the page layout editor. To help your users see the most relevant records, set up two or more dynamic related lists with different filters on the same object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d201193e82">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201193e82 ">To create dynamic related lists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201193e82 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201193e82 ">To create and save Lightning pages in the Lightning App
              Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201193e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

You can create dynamic related lists for custom objects and for Salesforce record home objects that are enabled for LWC. Dynamic related lists are supported by default on desktop. To use them on mobile, enable Dynamic Related Lists for Mobile (Beta) in Salesforce Mobile App Setup.

1. From Setup, in the Quick Find box, enter App Builder, and then select **Lightning App Builder**.
2. Edit an existing record page, or click **New** to create one.
3. To add a new dynamic related list to your record page, drag the Dynamic Related List–Single component onto the page.
4. To upgrade an existing list, select a Related List–Single component on the record page. Then, in the properties pane, click **Upgrade Now** to convert it to a Dynamic Related List–Single component.
    
    ![Upgrade to Dynamic Related Lists](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lab_upgrade_dynamic_related_list.png)
    
    When you upgrade a list, Salesforce uses your assigned page layout to populate the fields and actions in the properties pane. If a related list isn’t defined on the object’s page layout, fields populate the properties pane in the default order defined by Salesforce, and actions don’t populate automatically.
    
    If you don’t see the option to upgrade, Dynamic Related List–Single isn’t supported for the object associated with the record page or for the related list selected in the properties pane.
5. In the Dynamic Related List–Single properties pane, customize the list.
    - Select the related list to add to the page and which record the list comes from.
    - Give the list a descriptive name.
    - Select a list type to define how the list appears on the page, and choose the number of records to show in the list.
    - Show or hide actions on the list, and choose the actions that are available.
    - Select and order the fields to show as columns in the list, and define the record sort order.
    - Filter the records in the list. Users can’t remove the filters that you apply.
6. To add visibility rules based on the record field, device type, or other filters, click **Add Filter**.
    
    The ![Eye icon indicates visibility rules are applied to action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/dynamic_actions_eye_icon.png) on the component indicates that visibility rules are applied.
7. Save your changes to the record page, and then activate the page to share it with your users.

#### See Also

- [Standard Lightning Page Components](https://help.salesforce.com/s/articleView?id=platform.lightning_page_components.htm&release=264.0.0&type=5 "Standard components are Lightning components built by Salesforce. Several standard components are available when creating Lightning pages.")