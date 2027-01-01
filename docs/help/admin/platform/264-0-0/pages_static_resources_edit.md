---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad711cab315ffbf12bd51c5afe4a684addbd689a1a1400273f97c41f5de17814
title: View and Edit Static Resources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/pages_static_resources_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.pages_static_resources_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2463b4c831d8858a63acaf684e9cf699c12d6c1048ca693a1fec7352068da115
description: Edit, delete, and clone static resources.
products:
  - Salesforce Platform
release: "264"
---
# View and Edit Static Resources

Edit, delete, and clone static resources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13219e82">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13219e82 ">Clone, edit, or delete static resources:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13219e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From **Setup**, enter Static Resources in the Quick Find box, then select **Static Resources**.
2. To view the resource details, click the name of a resource. Available details include the MIME type, the size of the resource in bytes, when it was created, and when it was last modified.
    
    From the detail page, you can do any of the following:
    
    - **Edit** the resource
    - **Delete** the resource
    - **Clone**: Create a copy of the resource with a unique name.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_important.png)

Important The **View Setup and Configuration** permission controls what users can view the setup page used to configure Static Resources. It does not control access to the static resource content itself. Instead all users can access the static resources content server by /resource URIs. However security on the Visualforce pages which utilize the static resources can be controlled via user profiles. For more information see [Visualforce Page Security](https://help.salesforce.com/articleView?id=pages_page_level_security.htm&language=en_US) .

#### See Also

- [Define Static Resources](https://help.salesforce.com/s/articleView?id=platform.pages_static_resources_create.htm&release=264.0.0&type=5 "You can use static resources to upload content that you can reference in a Visualforce page, including archives (such as .zip and .jar files), images, style sheets, JavaScript, and other files. You can use static resources only within your org, so you can’t host content here for other apps or websites.")
- [Manage Static Resources](https://help.salesforce.com/s/articleView?id=platform.pages_static_resources_manage.htm&release=264.0.0&type=5 "After creating static resources, you can customize, edit, and delete them.")
- [Static Resources](https://help.salesforce.com/s/articleView?id=platform.pages_static_resources.htm&release=264.0.0&type=5 "Static resources allow you to upload content that you can reference in a Visualforce page, including archives (such as .zip and .jar files), images, style sheets, JavaScript, and other files. Static resources can be used only within your Salesforce org, so you can’t host content here for other apps or websites.")