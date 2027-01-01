---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1696020d4f86bd6a4bd15e6bc6dd3c077c6be6801fabbf037788a14e047a0220
title: Set Up the Salesforce Connection to Amazon S3
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_the_salesforce_connection_to_amazon_s3.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_the_salesforce_connection_to_amazon_s3.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0836a7257e752bd7f36809bba9ef091aa35db659e53ad0283e7efc8eb827831f
description: Access, link to a record, and stream Amazon S3 files by configuring Amazon S3 as an external data source in Salesforce.
products:
  - Public Sector
release: "264"
---
# Set Up the Salesforce Connection to Amazon S3

Access, link to a record, and stream Amazon S3 files by configuring Amazon S3 as an external data source in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Enable Files Connect

Let users access, link to a record, and stream files from an external storage system, such as Amazon S3.

We recommend that you use Reference as the File Sharing mode during configuration. The Copy mode of File Sharing doesn’t support files larger than 2 GB.

For instructions, see [Enable Salesforce Files Connect for Your Organization](https://help.salesforce.com/s/articleView?id=experience.admin_files_connect_enable.htm&type=5&language=en_US).

## Enable File Access in Amazon S3

Let users access and link Amazon S3 files to a record, such as a case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11085e118">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11085e118 ">To enable file access in Amazon S3:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11085e118 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, enter External Storage in the Quick Find box, and then select **External Storage Settings**.
2. Turn on **Access files in Amazon S3**.

## Configure a Named Credential for Amazon S3

Secure and simplify authenticated API callouts to your Amazon S3 buckets by defining a named credential. To simplify the setup of authenticated callouts, create an external credential to specify an authentication protocol and then specify a named credential as the callout endpoint.

1. Create an external credential and its principal to specify details of how Salesforce authenticates callouts to resources in Amazon Web Services over HTTP by using the AWS Signature v4 protocol.
    
    For higher security, we recommend that you use STS. See [Create or Edit an AWS Signature v4 External Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_awssig4_ext_cred.htm&type=5&language=en_US).
2. Define a named credential to specify the URL of a callout endpoint.
    
    Make sure that the URL is in this format: https://<bucketname>.s3.<region>.amazonaws.com.
    
    For example, `https://evidences-user2.s3.us-west-2.amazonaws.com`. See [Create a Named Credential.](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_named_credential.htm&type=5&language=en_US)
3. Use the principal to link the external credential to a permission set or user profile so that users can make callouts using the named credential.
    
    See [Enable External Credential Principals](https://help.salesforce.com/s/articleView?id=xcloud.nc_enable_ext_cred_principal.htm&type=5&language=en_US).

## Define an External Data Source for Amazon S3

Let business users, such as caseworkers and investigators, access Amazon S3 as an external data source from within Salesforce.

1. From Setup, in the Quick Find box, enter External, and then select **External Data Sources**.
2. Click **New External Data Source**.
3. Enter the external data source label and name.
4. Select **Files Connect: Amazon S3** as the type of the external data source.
5. Select the named credential that contains the URL to the Amazon S3 bucket.
6. If necessary, modify the presigned URL timeout.
7. Save your changes.

## Enable User External Credentials

Make sure that all users who need to access the Amazon S3 content have read access to user external credentials.

See [Enable Use External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_user_external_credentials.htm&type=5&language=en_US)

## Add the Named Credential URL as a Trusted URL

Specify the named credential URL as a trusted URL ​​that your users and the network can interact with.

Select these Content Security Policy (CSP) directives for the trusted URL: scripts, images, audio and video. The Lightning components, third-party APIs, and WebSocket connections can load these directives from the trusted URL.

See Add or Edit a Trusted URL and Specify CSP Directives for a Trusted URL sections in [Managed Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&type=5&language=en_US).

## Create and Assign User Permissions to Access Files in Amazon S3

Create a permission set for the business users to access files in S3 buckets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11085e376">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11085e376 ">To create and assign permission sets:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11085e376 ">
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
2. Create a permission set.
    
    For example, AmazonS3 User Access.
3. Make sure that User License is set to the default option **None**.
4. Save your changes.
5. Click **System Permissions**, then click **Edit**.
6. To access files in Amazon S3, select **Files Connect Cloud**.
7. Save your changes.
8. Click **Manage Assignments** in the toolbar at the top of the page. Then, click **Add Assignments**, select users for the permission set, and click **Assign**.
9. In Setup, return to the detail page for the permission set.
10. For a permission set, in the Apps section, click **External Data Source Access**.
11. Click **Edit**, add specific data sources to the Enabled External Data Sources list, and click **Save**.

#### See Also

- [Collaborate Within Your Company](https://help.salesforce.com/s/articleView?id=experience.collab_within_company.htm&language=en_US)
- [Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&type=5&language=en_US)
- [Named Credentials Developer Guide: Get Started with Named Credentials](https://developer.salesforce.com/docs/platform/named-credentials/guide/get-started.html)
- [Apex Developer Guide: Named Credentials as Callout Endpoints](https://developer.salesforce.com/docs/atlas.en-us.252.0.apexcode.meta/apexcode/apex_callouts_named_credentials.htm)
- [Let Users and Administrators Access Files Connect Data Sources](https://help.salesforce.com/s/articleView?id=experience.admin_files_connect_perm.htm&type=5&language=en_US)