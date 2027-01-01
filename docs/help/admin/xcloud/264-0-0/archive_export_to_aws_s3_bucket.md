---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8739e116d1fa64c2a5736469c6e7715b2df72d986adfe1ef236e8f97ad12dba4
title: Export to AWS S3 Bucket
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_export_to_aws_s3_bucket.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_export_to_aws_s3_bucket.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 222e8857bf015f0d3d53fcd44e6639e2a5d8541808a6442653730adde92f7856
description: Export data from the Archive app to an AWS S3 bucket as CSV files, including attachments. Run a one-time export, or turn on daily incremental exports to send only newly archived data.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Export to AWS S3 Bucket

Export data from the Archive app to an AWS S3 bucket as CSV files, including attachments. Run a one-time export, or turn on daily incremental exports to send only newly archived data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This topic applies to non-Hyperforce regions. On Hyperforce, Archive generates a bucket policy instead of access keys, and object selection isn't available. To export on Hyperforce, see [Export Archive Data to Your Amazon S3 Bucket on Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.archive_export_to_s3_hyperforce.htm&release=264.0.0&type=5 "Send data from the Archive app on Hyperforce to an Amazon S3 bucket that you control. Archive generates the bucket policy, so you grant access in AWS without sharing access keys. Archive exports all objects in your staging area and groups them by object type.").

To export data to an S3 bucket, create an S3 bucket in one of the AWS regions. For more information, see [Creating a General Purpose Bucket](https://docs.aws.amazon.com/AmazonS3/latest/userguide/create-bucket-overview.html) in the AWS S3 User Guide.

Before you export data, generate an AWS Identity and Access Management (IAM) access key with write access. If you create the access key as an AWS admin, it automatically has read and write permissions.

Export Size, Storage, Security, and Sharing

- For up to 100,000 records, we recommend a one-time full export with the **Export All Objects** option. For larger datasets, use incremental exports. After an initial export, schedule incremental exports with the **Automatically export new data** option.
- Salesforce doesn't assume responsibility for data security, privacy, or protection after the data is exported from Archive to external storage. You're solely responsible for managing your S3 bucket's security, such as policies and permissions.
- You can export only to storage that matches your account with Archive. For example, if you're running on AWS, you can export to an S3 bucket. Exporting to an S3 bucket includes all attachments.
- Exports to an S3 bucket or a CSV file don't apply record sharing. Users with the Archive Enable Export permission, which is in the Archive Admin permission set, can export every record that matches the export settings. Treat this permission as you would Modify All and give it only to a small group of Archive admins.

To export data to your S3 bucket:

1. At the top right of the home page, click the Export icon.
2. Select **S3 bucket**.
3. Provide these AWS credentials.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74094e111">AWS Credential</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74094e114">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="AWS Credential" class="slds-cell-wrap" style="vertical-align:top;" headers="d74094e111 ">AWS Access Key ID</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74094e114 ">IAM access key ID, such as
                  <code>FAKEKEYAKIA2EYKPPXN</code>.
                </td>

              </tr>
              <tr class="">
                <td data-label="AWS Credential" class="slds-cell-wrap" style="vertical-align:top;" headers="d74094e111 ">AWS Secret Access Key</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74094e114 ">Corresponding secret access key.</td>

              </tr>
              <tr class="">
                <td data-label="AWS Credential" class="slds-cell-wrap" style="vertical-align:top;" headers="d74094e111 ">S3 Path</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74094e114 ">
                  <p>S3 bucket name where the data is stored, such as
                    <code>s3-bucket-name/folder/</code>.
                  </p>
                  <p style="margin-bottom:0;">Optionally,
                    create a folder in your bucket and add it to
                    the path. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="AWS Credential" class="slds-cell-wrap" style="vertical-align:top;" headers="d74094e111 ">AWS Region</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74094e114 ">Region where your S3 bucket is located, such as
                  <code>us-east-1</code>.
                </td>

              </tr>
            </tbody>
          </table>
4. Optionally, schedule an automatic export.
    
    To export new data daily, select **Automatically export new data**. Each run exports only data archived since the previous run. After an initial export, we recommend this option for datasets larger than 100,000 records.
5. Select an export setting.
    
     
    | Export Setting | Description |
    | --- | --- |
    | Export All Objects | Export all available objects to the S3 bucket. |
    | Export Selected Objects Only | Select specific objects to export. The initial export includes all selected objects. If you turn on automatic exports, later exports contain only incremental data. |
6. Click **Save & Export**.
    
    Archive generates a snapshot of the archived data at the time of export. The export doesn't include data archived after the export starts.
7. Go to your S3 bucket to confirm the export.

Every export generates a unique Request ID, which you can find at the top of the S3 bucket page. This ID includes a unique number, followed by the export date and time.

#### See Also

- [Archive Incremental Export](https://help.salesforce.com/s/articleView?id=xcloud.archive_incremental_export.htm&release=264.0.0&type=5 "Incremental exports to an Amazon S3 bucket send only data archived since your last export, instead of the entire dataset from the Archive app every time. They run daily and send CSV files that include attachments.")
- [Export Archive Data to Your Amazon S3 Bucket on Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.archive_export_to_s3_hyperforce.htm&release=264.0.0&type=5 "Send data from the Archive app on Hyperforce to an Amazon S3 bucket that you control. Archive generates the bucket policy, so you grant access in AWS without sharing access keys. Archive exports all objects in your staging area and groups them by object type.")