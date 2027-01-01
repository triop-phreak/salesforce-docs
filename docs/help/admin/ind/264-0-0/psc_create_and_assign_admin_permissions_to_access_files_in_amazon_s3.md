---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e9827adb5b64264928eca5fe9d71b75c3eb6d1711d1246d7453cc9f672de14b
title: Create and Assign Admin Permissions to Access Files in Amazon S3
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_and_assign_admin_permissions_to_access_files_in_amazon_s3.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_and_assign_admin_permissions_to_access_files_in_amazon_s3.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df523be850354a97e8e4e12ce8b2a92b4737c15e0af210c26213836e1abb982b
description: Create a permission set for the admins to connect to Amazon S3 and manage files in Amazon S3 buckets.
products:
  - Public Sector
release: "264"
---
# Create and Assign Admin Permissions to Access Files in Amazon S3

Create a permission set for the admins to connect to Amazon S3 and manage files in Amazon S3 buckets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63957e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63957e60 ">To create and assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63957e60 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p>Assign Permission
                Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
2. Create a permission set. For example, AmazonS3 Admin Access.
3. Make sure that User License is set to the default option “None.”
4. Save the changes.
5. Click **System Permissions**, then click **Edit**.
6. To access files in Amazon S3, select **Files Connect Cloud**.
7. Save your changes.
8. Click **Manage Assignments** in the toolbar at the top of the page. Then, click **Add Assignments**, select users for the permission set, and click **Assign**.

#### See Also

- [Let Users and Administrators Access Files Connect Data Sources](https://help.salesforce.com/s/articleView?id=experience.admin_files_connect_perm.htm&type=5&language=en_US)