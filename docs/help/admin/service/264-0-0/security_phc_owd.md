---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 835be320ede8f3b5f8ab62314a146087040f58ad464f049cd79246c814b8406b
title: View the Sharing Organization-Wide Defaults Report for Portal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/security_phc_owd.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.security_phc_owd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 734aedf15ffc42f0cc2bf092a5aa33028691cd57d1622e9262be8d1bd45c32c1
description: The Sharing Organization-Wide Defaults report—one of the portal health check reports—lists standard and custom objects and the default access setting for each object. You can use this report to review and edit the organization-wide default settings that expose records to portal users.
products:
  - Service Cloud
release: "264"
---
# View the Sharing Organization-Wide Defaults Report for Portal Users

The Sharing Organization-Wide Defaults report—one of the portal health check reports—lists standard and custom objects and the default access setting for each object. You can use this report to review and edit the organization-wide default settings that expose records to portal users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50.495049504950494%">
          <col style="width:49.504950495049506%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22659e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22659e54 ">To view portal health check reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22659e54 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Manage Users</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify All
                Data</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22659e54 ">To set default sharing access:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22659e54 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

Organization-wide default settings specify each object's default access level for users in your organization. If an object's default access level is Public, users with enabled object permissions (“Read,” “Create,” “Edit,” or “Delete”) may be able to access records that they don't own. For example, if the default access setting for the account object is Public Read/Write, then any user with the “Read” permission on the account object can view any account record. When setting organization-wide defaults, you want to make sure you don't let portal users see objects they shouldn't access.

1. From Setup, enter Portal Health Check in the Quick Find box, then select **Portal Health Check**.
2. Click **Sharing Organization-Wide Defaults**.
    
    The report lists the default access setting for each object. If an object's default access is Public, Show Details (for calendar), or Use (for price book), portal users with object permissions can access other users' records. In this case, the Security column indicates a weak organization-wide default setting. You can view the specific object permissions granted to portal profiles in the [Object Access and Field-Level Security report](https://help.salesforce.com/s/articleView?id=service.security_phc_fls.htm&release=264.0.0&type=5 "Object permissions specify the access that users have to standard and custom objects. It is important to monitor this information for portal user profiles to ensure that portal users have access to only the appropriate objects and fields. The Object Access and Field-Level Security report—one of the portal health check reports—allows you to do just that.").
    
    If the object's default access is Private, Hide Details (for calendar), or No Access (for price book), the Security column indicates a strong organization-wide default setting. Even with a strong organization-wide default setting, portal users may have access to other users' records through exceptions such as sharing rules.
    
    If Grant Access Using Hierarchies is checked, any user above a record owner in a territory or role hierarchy can access the owner's records for that object.

From the report page, you can:

- Change the organization-wide sharing settings for any object by clicking **Edit**, then changing the settings on the Organization-Wide Sharing Defaults Edit page.
- Show a filtered list of items by selecting a predefined view from the drop-down list.
- Return to the list of reports by clicking **Back to list: Portal Health Check Reports**.