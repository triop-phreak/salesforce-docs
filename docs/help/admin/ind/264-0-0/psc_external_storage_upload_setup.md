---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89f1bd701a27573727a0f7e4f2201637ead92eca4afd3051fe43382e0e7a2e0b
title: Set Up File Upload to Amazon S3
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_external_storage_upload_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_external_storage_upload_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b754d37fcd0fe6ac350e785ec724712e3ae724fa3f3dc4acd95f690a9291ca76
description: Let your users upload files to an Amazon S3 bucket from within Salesforce. For a standard configuration, specify the external data source. By default, files are uploaded to predefined file paths in the external data source.
products:
  - Public Sector
release: "264"
---
# Set Up File Upload to Amazon S3

Let your users upload files to an Amazon S3 bucket from within Salesforce. For a standard configuration, specify the external data source. By default, files are uploaded to predefined file paths in the external data source.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Enable File Upload to Amazon S3

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89461e81">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89461e81 ">To enable file upload to Amazon S3:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89461e81 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

**Before you begin**

[Set Up File Access in Amazon S3](https://help.salesforce.com/s/articleView?id=ind.psc_external_storage_access_setup.htm&release=264.0.0&type=5 "Set up Amazon S3 and use Files Connect to set up Amazon S3 as an external storage system in Salesforce.").

To enable file upload to Amazon S3:

1. From Setup, enter External Storage in the Quick Find box, and then select **External Storage Settings**.
2. Turn on **Upload files to Amazon S3**.

## Assign User Permissions to Upload Files to Amazon S3

Assign the required permission to the business users who need to upload files to S3 buckets.

1. From Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
2. Open the permission set that you created for accessing Amazon S3 files.
    
    For example, AmazonS3 User Access.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note If the permission set for user access to Amazon S3 doesn’t exist, create it. See [Create and Assign User Permissions to Access Files in Amazon S3](https://help.salesforce.com/s/articleView?id=ind.psc_create_and_assign_admin_permissions_to_access_files_in_amazon_s3.htm&release=264.0.0&type=5 "Create a permission set for the admins to connect to Amazon S3 and manage files in Amazon S3 buckets.").
3. Click **System Permissions**, then click **Edit**.
4. Select **Upload Files to Amazon S3**.
5. Save your changes.
6. Click **Manage Assignments** in the toolbar at the top of the page. Then, click **Add Assignments**, select users for the permission set, and click **Assign**.

## Customize File Upload Storage Settings

Use the sample flow template, Get File Upload Configuration for External Storage, to set up storage for uploaded files in your Amazon S3 bucket. This flow lets you define the external data source and the file paths where your uploaded files will be stored. You must customize this flow for it to work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89461e260">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89461e260 ">To specify file storage settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89461e260 ">Upload files to Amazon S3</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89461e260 ">To customize a flow:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89461e260 ">Manage Flow</td>

            </tr>
          </tbody>
        </table>

The Get File Upload Configuration for External Storage flow template provides the following output parameters after it runs:

- bucketPath variable: Defines the file path in the Amazon S3 bucket where your uploaded files are stored.
- filesConnectRepository variable: Stores the record of the Files Connect repository for the Amazon S3 external data source.

To define file upload storage settings:

1. From Setup, enter Flows in the Quick Find box, then select **Flows**.
2. Select the **Get File Upload Configuration for External Storage** flow.
3. Clone and customize the flow for your specific requirements.
4. From Setup, enter External Storage in the Quick Find box, then select **External Storage Settings**.
5. Click **Edit**, and select **Custom Configuration**.
6. In the **Flow Definition** field, select the flow you customized.
7. Save your changes.