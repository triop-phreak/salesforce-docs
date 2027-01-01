---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ab05616a0b41a21c5257f55de99d55132b64cbd9dbfb3678b168f02fa24be0b
title: Set Up a Google Cloud Storage Target Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_set_up_a_google_cloud_storage_target_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_a_google_cloud_storage_target_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a1c3aac07836ad5ffde8af03a0fa34d2c9fe71ce2e0758de796d978142eb5cd
description: After you create your Data 360 instance, you can set up a Google Cloud Storage (GCS) connection.
products:
  - Data 360
release: "264"
---
# Set Up a Google Cloud Storage Target Connection

After you create your Data 360 instance, you can set up a Google Cloud Storage (GCS) connection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d24533e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24533e62 ">To access Data Cloud Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24533e62 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisites

- Complete the tasks in [Google Cloud Storage Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-gcs-connector.html).
- Review the [Data Cloud IP Allowlist](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&release=264.0.0&type=5 "Data 360 uses these IP addresses to communicate with external services such as Amazon S3, Google Cloud Storage, Azure blob storage, Snowflake, or SFTP. If your security policy requires a strict network ACL (access control list), make sure to include these IP addresses to your allowlists.") and make sure the GCS Connection has necessary access.

1. In Data 360, select **Data Cloud Setup**.
2. Under External Integrations, select **Other Connectors**.
3. Click **New**, and click **Target**.
4. Select **Google Cloud Storage**, and click **Next**.
5. Enter a connection name, connection API name, authentication details: access key, secret key, and connection details: bucket name and parent directory.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:25.97402597402597%"> <col style="width:74.02597402597402%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Access key</td><td class="slds-cell-wrap" style="vertical-align:top;">The access key generated during creation of the key in Google Cloud Storage platform</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Secret key</td><td class="slds-cell-wrap" style="vertical-align:top;">The secret key is generated during creation of the key in Google Cloud Storage platform.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Bucket name</td><td class="slds-cell-wrap" style="vertical-align:top;">The name of the bucket where you set up permissions in Google Cloud Storage platform.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Parent directory</td><td class="slds-cell-wrap" style="vertical-align:top;">The folder in the bucket where you want to transfer the data. It doesn’t include the bucket name.</td></tr></tbody></table>
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)
    
    Important It’s recommended to use a different parent directory for source and target connection.
6. To review your configuration, click **Test Connection**.
7. Click **Save**.

#### See Also

- [_External_: Protecting resources with VPC Service Controls](https://cloud.google.com/compute/docs/instances/protecting-resources-vpc-service-controls)
- [_Salesforce Help_: Create a File Storage Activation Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_cloud_file_storage_activation_target.htm&release=264.0.0&type=5 "Create an activation target in Data 360 to publish segments and batch data model objects (DMOs) to external file storage activation platforms like Amazon S3, SFTP, Google Cloud Storage (GCS), or Microsoft Azure blob storage.")