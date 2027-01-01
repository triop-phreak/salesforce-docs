---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d5d32a7111568751aef0398cbc520688156211642215ec74adf35427c7ff44b
title: Use a Technical Vendor to Create a Granular Data Center Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_lakes_create_tech.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_create_tech.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c352abe8475c2e769b4b8f4f3ec15af4bfd37344967149f0ca88016e60eb5cbd
description: To create a Granular Data Center data stream, use a technical vendor. A technical vendor is a data storage service, such as DropBox or Amazon S3. The process for defining the Granular Data Center data stream is dynamic according to the vendor, so it’s possible that not every step listed is relevant.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Use a Technical Vendor to Create a Granular Data Center Data Stream

To create a Granular Data Center data stream, use a technical vendor. A technical vendor is a data storage service, such as DropBox or Amazon S3. The process for defining the Granular Data Center data stream is dynamic according to the vendor, so it’s possible that not every step listed is relevant.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99012e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99012e38 ">To create a Granular Data Center data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99012e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. From the **Connect & Mix** tab, select the **Granular Data Center** tab, and then **Granular Data Center Data Streams**.
2. Click **Add New**.
3. Click **Technical Vendors**.
    
    ![data\_lake\_technical\_vend](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/datalakes/dato_data_lakes_technical.png)
4. Select a vendor. For example, **Google Cloud Storage**.
5. The delivery method is already selected, but you can select a different vendor here.
    
    ![techical\_vendor\_google](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/datalakes/data_lakes_tech_google.png)
6. To merge all the files that accumulate between retrievals into one large file, select **Use Direct Retrieval** (1).
7. If you choose Google Cloud Storage as your technical vendor, you also must provide a Private Key. For more information, see [Creating and managing service account keys](https://docs.cloud.google.com/iam/docs/keys-create-delete).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note When using Google Cloud Storage connector with Direct Retrieval the directory should NOT include leading and trailing slashes, for example: /folder1/folder2/file.csv/ should be folder1/folder2/file.csv
8. If you’re using S3 as your technical vendor you can turn on the **Assume an IAM Role** toggle. You can use the IAM role when you don’t want to use the usual authentication method of providing an access key and secret key. Instead, you can grant Marketing Cloud Intelligence access to assume a role defined in your AWS account.
    
    But first you must set up the role and make sure that the Marketing Cloud Intelligence account gets the relevant permissions to assume this role. See [Providing Access to AWS Accounts](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html). Marketing Cloud Intelligence’s AWS account ID is: **234641932592**.
    
    After you have access, define these details:
    
    ![s3\_technical\_vendor](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/datalakes/data_lakes_S3_Iam.png)
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Assume an IAM Role</strong></td><td class="slds-cell-wrap">Turn on to enable the assume role options (1).</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">IAM Role ARN</strong></td><td class="slds-cell-wrap">Enter the IAM role that you’re assuming (2).</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">IAM Role External ID:</strong></td><td class="slds-cell-wrap">(Optional) If you set up access with an external ID, add it here (3).</td></tr></tbody></table>
9. Enter your credentials (2).
10. To delete the data after it downloads, select **Delete After Download** (3).
11. To retrieve only new files and not all files, select **Retrieve Only New Files** (4).
12. Define the frequency for when to retrieve data (5).
13. To change the mapping and customize the data, click **Mapping**. (See [Mapping Data Lake Data](https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_mapping.htm&release=264.0.0&type=5 "If you uploaded a file or used a technical vendor to create a Granular Data Center data stream, you’re redirected to a mapping preview screen. Here you can verify that your data has been identified correctly, change mapping, add mapping formulas, and more. When data is uploaded to a Granular Data Center data stream, a table is created. The table is dynamic according to the type of loaded data. The type affects the data load options and behavior.") for more information.)
14. To define advanced settings, click **Advanced Settings**. (See [Advanced Settings in Marketing Cloud Intelligence Streams](https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams.htm&language=en_US) for more information.)
    
    Not all settings are relevant to Granular Data Center data streams, so some options don’t appear or are disabled.
    
    A new Granular Data Center data stream is created with all the correlating tables.

- **[Direct Retrieval](https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_create_tech_direct.htm&release=264.0.0&type=5)**  
    Direct retrieval solves the bottlenecks that can occur when processing a large number of files in between retrieval cycles. It also helps in managing the data stream’s execution log, which can be a challenge when the number of files that accumulate between processing cycles is in the thousands.