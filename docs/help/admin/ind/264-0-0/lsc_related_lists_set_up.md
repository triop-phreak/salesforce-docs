---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1230cafb54c9a450cfc97d44dfdde7db13e8f83fb7206e61f1b8b73a4d37acc1
title: Create Related Lists for Life Sciences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_related_lists_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_related_lists_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1ca488ef5968acbd62c09954a82a738b2a46e7796d5429ec1e294f74dcbf638
description: Add a Life Sciences Customer Engagement related list to the page layout for Life Sciences objects, standard Salesforce objects, and custom objects. The related list appears in Life Sciences Cloud on desktop and in the mobile app.
products:
  - Life Sciences
release: "264"
---
# Create Related Lists for Life Sciences

Add a Life Sciences Customer Engagement related list to the page layout for Life Sciences objects, standard Salesforce objects, and custom objects. The related list appears in Life Sciences Cloud on desktop and in the mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d248520e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d248520e66 ">To configure the Life Sciences Customer Engagement related list:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d248520e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d248520e66 ">To create and save Lightning pages in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d248520e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

When you install the Life Sciences Customer Engagement managed package, these default Lightning record pages include some related lists automatically:

- Account
- Inquiry
- Visit

You can add a Customer Engagement related list to other standard and custom Lightning record pages.

1. From Setup, in the Quick Find box, search for and select **Lightning App Builder**.
2. Edit a record page, or create one.
3. Search the list of components for Related List, and then drag the Related List — Life Sciences component to the record page’s Related tab.
4. In the properties pane, customize the list.
    1. Enter the API name of the child object whose related records you want to show.
    2. Enter the API name of the field set that you created on the child object.
        
        The field set defines the fields that you want to use as the list’s columns.
    3. Enter the title of the related list.
    4. Enter the name of the Salesforce Lightning Design System (SLDS) icon that you want to include in the list header. Use the format group:name.
    5. Enter the API name of the action handler component that controls permissions for the new, edit, and delete actions.
        
        To use the standard New, Edit, and Delete actions in the related list, enter StandardUpdateDeleteHandler. This handler verifies that users have the required object permissions and any applicable Life Sciences workflow permissions to perform each action. If you leave this field blank, actions don't appear in the related list.
    6. To filter the records in the list, enter a WHERE clause in SOQL format.
        
        For example, enter AccountId = '{recordId}'. You can also filter on a polymorphic field. For example, `ResponseContactPointRecId = '{recordId}'`.
    7. Enter the API name of the action handler component that handles the new action.
        
        To show the standard New action so users can create related records from the list, enter StandardNewAction.
    8. If the child object has record types, specify the record types that users can create from the list. Enter the record type API names in a semicolon separated list.
        
        If you don’t specify record types, users can create all types.
    9. To simplify data entry, enter the API name of the relationship field to be populated automatically on new related records. The relationship field must be added to the child record’s page layout.
    10. To open the standard View All page, enter StandardViewAll in the View All Component field. To show users a custom View All page on iOS devices, enter the name of the Lightning web component that you created.
    11. Choose whether to show the number of records in the list header.
5. To add visibility rules based on the record field, device type, or other filters, click **Add Filter**.
    
    The eye icon on the component indicates that visibility rules are applied.
6. Save your changes to the record page, and then activate the page to share it with your users.

After you add the related list to the page layout, create a metadata cache for the required profiles so users can access the data in the mobile app when they’re offline.

#### See Also

- [Get Help for Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&language=en_US)