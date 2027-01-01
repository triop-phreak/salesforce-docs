---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c97369dd00d985f8a7443910d7dd1c0e48fdbabee5d40583fee52e0df3106ee
title: Set Up an Amazon S3 Target Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_set_up_an_amazon_s3_target_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_an_amazon_s3_target_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e2619cee908d1dc6c5cfe4b052b06a5443e0e69215f4eb4e17a3515e0147c79
description: After you create your Data 360 instance, you can set up an Amazon S3 target connection.
products:
  - Data 360
release: "264"
---
# Set Up an Amazon S3 Target Connection

After you create your Data 360 instance, you can set up an Amazon S3 target connection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d240710e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d240710e62 ">To access Data Cloud Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d240710e62 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisites

- [Prepare Your Amazon S3 Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-awss3-prerequisites.html)

1. In Data Cloud, go to **Data Cloud Setup**.
2. Under External Integrations, select **More Connectors**.
3. Click **New**.
4. Under Target, select **Amazon S3**, and click **Next**.
5. Enter a connection name and connection API name.
6. Enter authentication details.
    
    If you choose to use Access Key and Secret, click **Access Key/Secret Based**.
    
     
    | Field Label | Description |
    | --- | --- |
    | AWS Access Key | Programmatic username for API access to AWS. |
    | AWS Secret Access Key | Programmatic password for API access to AWS. |
    
    If you choose to use IdP, click **Identity Provider Based**. For more details, see [Use Identity Provider-Based Authentication for S3 Connectors](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-awss3-connector-idp-settings.html), and enter the values.
    
     
    | Field Label | Description |
    | --- | --- |
    | IAM Role Name | The Amazon Resource Name (ARN) specifying the role. |
    | External ID | It’s auto-generated connection ID. Enter the External ID in the AWS trust policy for the role before testing the connection. |
7. Enter connection details.
    
     
    | Field Label | Description |
    | --- | --- |
    | Bucket Name | Specific public cloud storage resource in AWS. |
    | Parent Directory | Parent folder that corresponds to the S3 bucket. |
8. To review your configuration, click **Test Connection**.
9. Click **Save**.

Use this Amazon S3 connection to create an activation target and activate data from Data 360 to your Amazon S3 bucket.

#### See Also

- [_Salesforce Developers_: Configure Amazon S3 Bucket Policies and Permissions](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-awss3-bucket-policies.html)
- [_Salesforce Developers_: Configure Permissions for Activation](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-awss3-bucket-policies.html#configure-permissions-for-activation)