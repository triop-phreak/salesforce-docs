---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 256c527c570e94837a7f7fac31ada01342800b2cc59f1ce372df54e23f90ba0e
title: Edit Action Link Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/action_link_group_template_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.action_link_group_template_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f82a82f54f9c322cbd51e42fb7f56b9b72ae03db7672839dd0069ee5ddf94951
description: You can edit all fields on an unpublished action link group template and on its associated action link templates.
products:
  - Salesforce Platform
release: "264"
---
# Edit Action Link Templates

You can edit all fields on an unpublished action link group template and on its associated action link templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;type=5&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Personal</strong> and <strong>Starter</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26252e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26252e69 ">To edit action link group templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26252e69 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26252e69 ">To edit action link templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26252e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Action Link Templates in the Quick Find box, then select **Action Link Templates**.
2. To edit an action link group template, click **Edit** next to its name.
    
    If the group template isn’t published, edit any field. If it is published, edit the Name field only.
3. To edit an action link template:
    1. Click the name of its master action link group template.
    2. Click the Action Link Template ID to open the detail page for the action link template.
    3. Click **Edit**.
        
        If the associated action link group template isn’t published, edit any field. If it’s published, edit any of these fields:
        
        - Action URL
        - HTTP Request Body
        - HTTP Headers
        
        These fields support context variables and binding variables.
        
        You can add and delete context variables in any of these fields.
        
        You cannot add a new binding variable. You can:
        
        - Move a binding variable to another editable field in an action link template.
        - Use a binding variable more than once in an action link template.
        - Use a binding variable more than once in any action link templates associated with the same action link group template.
        - Remove binding variables.

#### See Also

- [Design Action Link Templates](https://help.salesforce.com/s/articleView?id=platform.action_link_group_template_design.htm&release=264.0.0&type=5 "Before you create a template, consider which values you want to set in the template and which values you want to set with binding variables when you instantiate action link groups from the template.")
- [Create Action Link Templates](https://help.salesforce.com/s/articleView?id=platform.action_link_group_template_create.htm&release=264.0.0&type=5 "Create action link templates in Setup so that you can instantiate action link groups with common properties from Connect REST API or Apex. You can package templates and distribute them to other Salesforce orgs.")
- [Delete Action Link Group Templates](https://help.salesforce.com/s/articleView?id=platform.action_link_group_template_delete.htm&release=264.0.0&type=5 "When you delete an action link group template, you delete its associated action link templates and all action link groups that have been instantiated from the templates. Deleted action link groups disappear from any feed elements they've been associated with.")
- [Package Action Link Templates](https://help.salesforce.com/s/articleView?id=platform.action_link_group_template_package.htm&release=264.0.0&type=5 "Package action link templates to distribute them to other Salesforce organizations.")
- [_Apex Developer Guide_: Working with Action Links](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/connectapi_features_action_links.htm)
- [_Apex Developer Guide_: Define an Action Link in a Template and Post with a Feed Element](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/connectapi_examples_define_post_action_link_template.htm)