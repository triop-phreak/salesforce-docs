---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46f5db7babebfcbfea60bd9432249ea62374a0f6e47f1e110a466fe457ce3734
title: Manage Apex Triggers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/code_manage_triggers.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.code_manage_triggers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e4fdd948c89c0a608f9c877ba783568440f9f2ab29583bc8b43d94fe2890b16
description: A trigger is Apex code that executes before or after specific data manipulation language (DML) events occur, such as before object records are inserted into the database, or after records have been deleted.
products:
  - Salesforce Platform
release: "264"
---
# Manage Apex Triggers

A trigger is Apex code that executes before or after specific data manipulation language (DML) events occur, such as before object records are inserted into the database, or after records have been deleted.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;type=5&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="code_manage_triggers__Apex_Code_editions_text"><a name="code_manage_triggers__Apex_Code_editions_text"></a><strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:75.5%">
        <col style="width:24.5%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32362e78">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32362e78 ">
            <span id="code_manage_triggers__trigger_perm_text"><a name="code_manage_triggers__trigger_perm_text"><!-- --></a>To define, edit, delete, and set version settings for Apex
              triggers:</span>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32362e78 ">Author Apex</td>

        </tr>
      </tbody>
    </table>

Triggers are stored as metadata in Salesforce. A list of all triggers in your organization is located on the Apex Triggers page in Setup. Triggers are also associated and stored with specific objects and are listed in the object management settings for each object. For additional development functionality, use the Developer Console.

You can add, edit, or delete Apex using the Salesforce user interface only in a Developer Edition organization, a Salesforce Enterprise Edition trial organization, or sandbox organization. In a Salesforce production organization, you can change Apex only by using the Metadata API `deploy` call, the Salesforce Extensions for Visual Studio Code, or the Ant Migration Tool. The Salesforce Extensions for Visual Studio Code and Ant Migration Tool are free resources provided by Salesforce to support its users and partners, but are not considered part of our Services for purposes of the Salesforce Main Services Agreement.

You can only create triggers from the associated object, not from the Apex Triggers page. See [Define Apex Triggers](https://help.salesforce.com/s/articleView?id=platform.code_define_trigger.htm&release=264.0.0&type=5 "Apex code can be invoked by using triggers. Apex triggers can be configured to perform custom actions before or after changes to Salesforce records, such as insertions, updates, or deletions.").

After you have created an Apex class, you can perform various actions on the Apex Triggers page.

- Click **Edit** next to the trigger name to modify its contents in a simple editor.
- Click **Del** next to the trigger name to delete the trigger from your organization.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)
    
    Note
    
    - A ![Managed - Installed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/icoManagedInstalled.gif) icon indicates that an Apex trigger is in an installed managed package. You cannot edit or delete a trigger in a managed package.
    - A ![Managed - Deleted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/icoManagedDeleted.png) icon indicates that an Apex trigger in a previously released managed package will be deleted on the next package upload. You can choose to undelete the Apex trigger through the package detail page.
- Click **Compile all triggers** to compile all the Apex triggers in your organization. Managed package triggers can be compiled only through the **Compile all triggers** link because they cannot be saved. Otherwise, saving Apex triggers that aren't from a managed package causes them to be recompiled. This link compiles all the Apex triggers in your organization, whether or not they are from a managed package.
- Click **Compile only invalid triggers** to recompile only invalid Apex triggers in your organization. Salesforce automatically identifies only triggers that require recompilation, which reduces compilation overhead and minimizes potential runtime errors. Routinely perform this targeted recompilation to prevent runtime delays during peak traffic. If the compilation is successful, you see a confirmation message. If the compilation is unsuccessful, you see a list of problems and warnings for each affected trigger.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)

Note The namespace prefix is added to Apex classes and triggers, Visualforce components and pages, brand templates, folders, s-controls, static resources, web links, and custom report types if they are included in a managed package. However, if you don't have customize application permissions, the namespace prefix field is not displayed for brand templates, folders, and custom report types.

#### See Also

- [Define Apex Triggers](https://help.salesforce.com/s/articleView?id=platform.code_define_trigger.htm&release=264.0.0&type=5 "Apex code can be invoked by using triggers. Apex triggers can be configured to perform custom actions before or after changes to Salesforce records, such as insertions, updates, or deletions.")
- [Application Unit Tests](https://help.salesforce.com/s/articleView?id=platform.code_run_tests.htm&release=264.0.0&type=5 "Run Apex and automated flow unit tests on methods, classes, sets of classes, or your whole org.")
- [Find Object Management Settings](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_parent.htm&type=5&language=en_US)
- [_Apex Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers.htm)