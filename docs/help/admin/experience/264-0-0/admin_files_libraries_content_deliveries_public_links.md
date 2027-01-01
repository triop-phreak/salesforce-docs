---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fae0509a827c2e3558ab1ad667ea8dd45f09bcf73a0466ecf309f4997bff5a9c
title: Enable Content Deliveries and Public Links
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/admin_files_libraries_content_deliveries_public_links.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.admin_files_libraries_content_deliveries_public_links.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 183c9363134eea08f37c738f920859e5e5f4cd87f5130148a7a86165be66403e
description: Use Content deliveries and public links to send links to files to people inside or outside your organization.
products:
  - Experiences
release: "264"
---
# Enable Content Deliveries and Public Links

Use Content deliveries and public links to send links to files to people inside or outside your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31634e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31634e52 ">To enable content deliveries and public links:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31634e52 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

With content deliveries, you can set a password or an expiration date for the link, and track how frequently the content is viewed. When you create a public link to a file, you can set a password and expiration date. Public links to folders don’t have password protection or link expiration. You can’t track content views on public links to files or folders.

Any time confidential documents are shared, we recommend requiring password protection.

1. From Setup, enter Content Deliveries and Public Links in the Quick Find box, and select **Content Deliveries and Public Links**. Select Content Deliveries feature can be enabled for users and Public Links can be enabled for users (Requires Content Deliveries).
2. From Setup, enter Permission Sets in the Quick Find box, and select **Permission Sets**. Select a permission set, click **System Permissions**, and select Create Public Links.
3. From Setup, enter Profiles in the Quick Find box, and select **Profiles**. Select a profile, and click **Edit**. In **General User Permissions**, select Create Public Links. You don't need this permission for files in a shared Salesforce CRM Content library. Instead, complete steps 1 and 2 and then ensure that the user is a library member and that **Deliver Content** is checked in the library permission definition.
4. From Setup, enter Content Permissions in the Quick Find box, and select **Content Permissions**. Next to Library Administrator in the list of library permissions, click **Edit**, enable **Deliver Content**, and save your changes.

After enabling content delivery and choosing a default for password protection, add the Content Deliveries related list to your page layouts to create new content deliveries and find details about existing deliveries on a record.

In addition to the global settings that enable content deliveries and public links for your org, you need to enable the user permissions "Create Content Deliveries" or "Create Public Links" on profiles or in permission sets.

Files in libraries are governed by settings in the library, not user permissions. To share files managed by a library, Deliver Content must be enabled for the user in the library.