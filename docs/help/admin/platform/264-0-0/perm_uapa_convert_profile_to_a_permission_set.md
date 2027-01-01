---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6a8e40ad4919c4ce8957ddea352d1a53ffddc5b654c394ad18c634ce2512799
title: Convert a Profile to a Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_uapa_convert_profile_to_a_permission_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_uapa_convert_profile_to_a_permission_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b6464ed629d68e7aca64dbe7a28d431c7a21c43445db0e9cc9616fa2f6b081f
description: Convert a profile to an editable permission set using the User Access and Permissions Assistant.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Convert a Profile to a Permission Set

Convert a profile to an editable permission set using the User Access and Permissions Assistant.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Starter</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28795e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e56 ">To use the User Access and Permissions Assistant:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e56 ">API Enabled AND Assign Permission Sets AND Customize Application AND Manage Custom
              Permissions AND Manage Profiles and Permission Sets AND Manage Session Permission Set
              Activations AND View Roles and Role Hierarchy AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28795e87">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e87 ">To access the User Access and Permissions Assistant:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28795e87 ">User Access &amp; Permissions Assistant Access</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note This topic is about the User Access and Permissions Assistant app. For information on downloading this app from AppExchange and installing it, see [Install the User Access and Permissions Assistant](https://help.salesforce.com/s/articleView?id=platform.perm_install_uapa.htm&release=264.0.0&type=5 "To use the User Access and Permissions Assistant, enable the Tooling API. Then download the app from AppExchange, and assign the packaged permission set that comes with the app.") in Salesforce Help.

1. In User Access and Permissions Assistant, select **Converter**.
2. Select the profile to convert.
3. Select **Convert to Permission Set**.
4. Name the permission set.
    
    Record types and tab access aren’t included in the conversion.
5. To view the conversion's status, click **View Batch Jobs**.
6. To view the new permission set, click **View Permission Set**.

#### See Also

- [Install the User Access and Permissions Assistant](https://help.salesforce.com/s/articleView?id=platform.perm_install_uapa.htm&release=264.0.0&type=5 "To use the User Access and Permissions Assistant, enable the Tooling API. Then download the app from AppExchange, and assign the packaged permission set that comes with the app.")