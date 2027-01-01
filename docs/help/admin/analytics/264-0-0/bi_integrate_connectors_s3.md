---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 169665b928729730715863df4f037b6cb92b9eb3b1a51be176e14801d522fa11
title: Amazon S3 Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_connectors_s3.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_s3.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14f9c7bb5d469fd4119ace7c247dc183e7ad5419ef672314c94d54d3936446a2
description: Create a remote connection using the Amazon S3 connector to sync CSV data from an S3 bucket to CRM Analytics.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Amazon S3 Connection

Create a remote connection using the Amazon S3 connector to sync CSV data from an S3 bucket to CRM Analytics.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note If you want to write from CRM Analytics to Amazon S3, use an [Amazon S3 Output Connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_output_amz_s3.htm&release=264.0.0&type=5 "Create a remote connection using the Amazon S3 output connector to write .csv data from CRM Analytics to an Amazon S3 bucket when using Data Prep.") instead.

## Connection Details

Knowing your S3 bucket folder hierarchy is important to configuring this connector. Set the S3 bucket settings and parent’s folder path when creating the connection. Then select one or more objects, which are the subfolders under the parent’s folder path, that contain the CSV files you want to sync to CRM Analytics. When you sync the connected object, CRM Analytics looks for a CSV file called schema\_sample.csv to detect the schema of the CSV data in the folder and to display a data preview. Note, however, that no data is imported from the schema\_sample.csv file. From the preview, you can view and change field attributes for all the files that you’re loading from the folder.

![Screenshot of data preview screen when using a connection to connect to a folder in Amazon S3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_connectors_s3_preview.png)

CRM Analytics uses the schema\_sample.csv to derive the available fields, so you can select the fields you want. Then, the connector loads the CSV files that match the selected field set in a subfolder, and appends the rows in a single object.

The permissions for the Amazon S3 account used to create this connection must include ListBucket and GetObject. Permissions must include resource grants to the bucket and either "any object" or, if you chose to be specific, the appropriate ARNs that represent the path and objects being referenced. For example:

![Amazon S3 permissions section with example permissions granted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_connectors_s3_permissions.png)

## Create the Connection

1. On the Data Manager Connections tab, click **New Connection**.
2. Click the name of the connector, and click **Next**.
3. Enter the connector settings.
4. To validate your settings and attempt to connect to the source, click **Save & Test**. If the connection fails, CRM Analytics shows possible reasons.

All settings require a value, unless otherwise indicated.

 
| Setting | Description |
| --- | --- |
| Connection Name | Required. Identifies the connection. Use a convention that lets you easily distinguish between different connections. |
| Developer Name | Required. The API name for the connection. This name can’t include spaces. The API name is used in your recipes to reference data extracted through this connection. You can’t change the developer name after you create the connection. |
| Description | Required. The description for the connection. |
| Authentication Type | Required. The authentication type. Valid values include `Root`, for standard authentication, and `IAM` for AWS Identity Access Management (IAM) authentication. Use IAM authentication for granular access to AWS data, setting up IAM users and roles in AWS. For more information on AWS IAM, see [Getting Started with IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/getting-started.html) on AWS |
| Access Key | Required. Your Amazon S3 bucket access key ID. |
| Secret Key | Required. Your Amazon secret access key. |
| AWS Role ARN | Required for IAM authentication. The ARN of the IAM role. You can find it on the IAM Role Setup in AWS. |
| Folder Path | Required. The path to the folder that you want to connect to. The path must start with the bucket name and can’t include the name of the subfolder whose data you want to sync. |
| Master Symmetric Key | Required. Use this to manage client-side encryption. You can connect to objects encrypted with customer master keys stored in the AWS Key Management Service or a customer-generated key in the 256-bit AES format. See [Amazon’s documentation](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingClientSideEncryption.html) for details. |
| Region Name | Required. The region of your S3 service, for example EU (Ireland). For the list of region names, see the S3 Region Names in CRM Analytics below. |

Amazon Region Names in CRM Analytics  
| Region Name | Amazon Code |
| --- | --- |
| US East (Ohio) | us-east-2 |
| US East (N. Virginia) | us-east-1 |
| US West (N. California) | us-west-1 |
| US West (Oregon) | us-west-2 |
| Africa (Cape Town) | af-south-1 |
| Asia Pacific (Hong Kong) | ap-east-1 |
| Asia Pacific (Mumbai) | ap-south-1 |
| Asia Pacific (Osaka) | ap-northeast-3 |
| Asia Pacific (Seoul) | ap-northeast-2 |
| Asia Pacific (Singapore) | ap-southeast-1 |
| Asia Pacific (Sydney) | ap-southeast-2 |
| Asia Pacific (Tokyo) | ap-northeast-1 |
| Canada (Central) | ca-central-1 |
| China (Beijing) | cn-north-1 |
| China (Ningxia) | cn-northwest-1 |
| EU (Frankfurt) | eu-central-1 |
| EU (Ireland) | eu-west-1 |
| EU (London) | eu-west-2 |
| Europe (Milan) | eu-south-1 |
| EU (Paris) | eu-west-3 |
| EU (Stockholm) | eu-north-1 |
| Middle East (Bahrain) | me-south-1 |
| South America (Sao Paulo) | sa-east-1 |
| AWS GovCloud (US-East) | us-gov-east-1 |
| AWS GovCloud (US-West) | us-gov-west-1 |

Keep these behaviors in mind when working with the Amazon S3 connector.

- Connected object names must start with a letter and contain only letters, digits, or underscores. Object names can’t end with an underscore.
- Only field names with combinations of alphanumeric, dot, underscore, or dash characters are supported. If a connector includes field names that contain other characters, such as spaces or brackets, the sync fails.
- The connector can sync up to 100 million rows or 50 GB per object, whichever limit is reached first. When using the connector, Salesforce Government Cloud org data is protected in transit with advanced encryption and can sync up to 10 million rows or 5 GB for each connected object, whichever limit is reached first.
- To avoid Amazon S3 connector setup timeout, choose a Folder Path with fewer than 5,000 entry options. An entry is the folder you intend to sync, the files within the folder, as well as all subfolders and subfiles. Recommended best practice is to create a bucket or folder within the bucket dedicated to Data Sync, populated with only the files to sync.
- Each connection can support up to 512 columns. For data with more columns, split the data, create multiple connections, and use a recipe to combine the datasets.
- Surround fields that contain quotes and commas in double quotes. Some CSV generators automatically double quote text fields when needed, while others do not. Due to inconsistent generator behavior, we recommend you surround all text fields in double quotes to ensure characters such as ' or , do not cause data sync issues
- The folder path that you specify in the connection settings must start with the bucket name and the parent folder. Don’t include the folder that you want to connect to. Let’s look at an example. You want to load files from the Call\_Back\_Logs\_2018\_Jan in S3. The folder path appears above the folder when you open it in S3.
    
    ![Screenshot of folder path above folder in S3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_connectors_s3_folder_path.png)
    
    The folder path in S3 starts with the bucket name (1), followed by a folder name (2). In this example, subfolder (3) contains CSV data that you want to sync. When you specify this connection’s folder path setting, you include only the bucket (1) and parent folder (2), not the subfolder (3) that you’re syncing. After you create the connection, all subfolders directly under the parent folder (2), including Call\_Back\_Logs\_2018\_Jan, appear as possible objects that you can sync using this connection.
    
    ![Folder oath field in connection settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_connectors_s3_folder_path_settings.png)
- Folder names in S3 must follow developer naming conventions, with no spaces or special characters.
- Copy one of the files in the subfolder and rename it schema\_sample.csv. Delete all rows in schema\_sample.csv except the header row and one row of sample data in the correct format for each column. CRM Analytics uses this file to detect the schema of the CSV data and doesn’t import any data from this file.
    
    ![Schema sample file highlighted in S3 folder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_connectors_s3_schema_sample.png)
- Each file that you want to load from the S3 subfolder must have a file name ending in .csv. Each file must also have a header row and the same fields as the schema\_sample.csv file. A file can have extra fields, but these fields aren’t loaded. CRM Analytics ignores files that don’t meet these requirements.
- Field names in the header row of each file must follow developer naming conventions, with no spaces or special characters. The header rows in your schema file and data files are case-sensitive, so use the same capitalization throughout.
- You can load only whole files, not parts of files.

## S3 Policy Example

The Amazon S3 bucket policy defines access to objects in the bucket. If the policy isn't set up correctly or is too restrictive, the S3 connector can fail with 403 errors.

Here is an example of a S3 bucket policy with minimum requirements to connect successfully with Salesforce with an IAM user:

```
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AllowListBucket",
      "Effect": "Allow",
      "Action": "s3:ListBucket",
      "Resource": "arn:aws:s3:::<bucket name>"
    },
    {
      "Sid": "AllowGetObject",
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:GetObjectVersion"
       ],
       "Resource": "arn:aws:s3:::<bucket name>/*"
    }
  ]
}
```

Replace <bucket name> with the name of your S3 bucket.

## Connection Example

To better understand how the S3 connector works under more complex scenarios, consider the following hierarchy in S3. The hierarchy has two buckets: Quarterly\_Financial\_Data and Call\_Logs. The first bucket has one level of folders. The second bucket has two levels: parent folders and subfolders. Here’s the S3 hierarchy.

- Quarterly\_Financial\_Data
    - 2018
        - 2018\_quarter1\_results.csv
        - 2018\_quarter2\_results.csv
        - 2018\_quarter3\_results.csv
        - 2018\_quarter4\_results.csv
    - 2019
        - 2019\_quarter1\_results.csv
        - 2019\_quarter2\_results.csv
        - 2019\_quarter3\_results.csv
        - 2019\_quarter4\_results.csv
- Call\_Logs
    - 2018\_Call\_Logs
        - Q1\_2018
            - call\_logs\_2018\_01.csv
            - call\_logs\_2018\_02.csv
            - call\_logs\_2018\_03.csv
        - Q2\_2018
            - call\_logs\_2018\_04.csv
            - call\_logs\_2018\_05.csv
            - call\_logs\_2018\_06.csv
        - Q3\_2018
            - call\_logs\_2018\_07.csv
            - call\_logs\_2018\_08.csv
            - call\_logs\_2018\_09.csv
        - Q4\_2018
            - call\_logs\_2018\_10.csv
            - call\_logs\_2018\_11.csv
            - call\_logs\_2018\_12.csv

Let’s look at how you can set up connections and connected objects to accomplish the following goals.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131577e718">Goal</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d131577e721">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Goal" class="slds-cell-wrap" style="vertical-align:top;" headers="d131577e718 ">Extract data from multiple buckets into <span>CRM Analytics</span>.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d131577e721 ">
              <p>Because each connection is associated with a single bucket, create a separate
                connection for each bucket.</p>
              <p style="margin-bottom:0;">For example, to extract data from the Quarterly_Financial_Data and Call_Logs
                buckets, create two connections, one for Quarterly_Financial_Data and another for
                Call_Logs. For each connection, set the appropriate bucket name in the Folder Path
                connection property.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Goal" class="slds-cell-wrap" style="vertical-align:top;" headers="d131577e718 ">Extract specific folders, but not all subfolders, from a parent folder.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d131577e721 ">
              <p>Create a connection for the parent folder, and then use the connection to connect
                to specific subfolders. </p>
              <p style="margin-bottom:0;">For example, to extract call logs from Q1_2018 and Q2_2018 folders, create one
                connection with folder path <kbd>Call_Logs/2018_Call_Logs</kbd>. Then
                create connected objects for Q1_2018 and Q2_2018.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Goal" class="slds-cell-wrap" style="vertical-align:top;" headers="d131577e718 ">Extract data from a subset of the CSV files under a folder.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d131577e721 ">
              <p>Move the subset of files into a subfolder, create the connection on the parent
                folder, and then use the connection to connect to the subfolder.</p>
              <p style="margin-bottom:0;">For example, to extract data from call_logs_2018_11.csv and
                call_logs_2018_12.csv, move these CSV files under a new subfolder under Q4_2018.
                Next, create a connection with folder path
                <kbd>Call_Logs/2018_Call_Logs/Q4_2018</kbd>. Finally, create a
                connected object based on the new subfolder.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Amazon S3 Connector Known Issues and Knowledge Articles](https://sfdc.co/amzs3connsearch)
- [Add and Remove Remote Objects and Fields from Data Sync](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_replicate_connection.htm&release=264.0.0&type=5 "Update data sync for connected external data sources to keep up with your changing business by adding objects, removing objects, and managing which fields are synced. Synced data is stored in CRM Analytics as objects that can be used in recipes.")