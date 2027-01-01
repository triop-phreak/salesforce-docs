---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8eacfb45ffb4ec86f762411a03d2a4468fde032c8a86069a63bbac15ba45162d
title: Connect Salesforce to AWS KMS and Create a Data Encryption Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_ekm_create_a_dek.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_create_a_dek.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b0631bbc032487e6245d30212765f3b10416c073bf7688cfb412a520f02cd94
description: When you configure your connection between Salesforce and AWS, you provide information about the AWS KMS key that you want Salesforce to use (key identifier, region, and description). You then generate a JSON structure and add that structure to your key policy in the AWS console for your key.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Connect Salesforce to AWS KMS and Create a Data Encryption Key

When you configure your connection between Salesforce and AWS, you provide information about the AWS KMS key that you want Salesforce to use (key identifier, region, and description). You then generate a JSON structure and add that structure to your key policy in the AWS console for your key.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption, and the External Key Management Service. Data 360 customers must also have the Platform Encryption for Consumption license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d189892e67">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d189892e67 ">To generate, destroy, export, import, upload, and configure
              tenant secrets and customer-supplied key material:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d189892e67 ">Manage Encryption Keys</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important Before you can use EKM, you must create and configure the AWS key you plan to use. See the [AWS Key Management Service](https://docs.aws.amazon.com/kms/latest/developerguide/overview.html) documentation.

You can also add information about your Salesforce key policy to your key policy in AWS KMS. Salesforce then uses this key policy to generate and wrap a data encryption key for encryption and decryption operations in Salesforce.

1. From Setup, in the Quick Find box, enter Platform Encryption, and then select **Advanced Settings**. Turn on **External Key Management**.
    
    You can now access External Key Management configuration controls on the Key Management page.
2. From Setup, in the Quick Find box, enter Platform Encryption and then select **Key Management**.
3. Click the tab for the service you need the EKM for (Data Cloud, Fields and Files - Probabilistic, Fields - Deterministic, Event Bus, or Search Index). Then click Generate Root Key located on the tab.
    
    The Configure a Key Management Service box appears.
4. Select **AWS Key Management Service**, and then click **Start**.
5. Follow the prompts for gathering and entering your AWS KMS key information. Enter its key identifier, region, and description. A unique description helps you distinguish between keys for efficient auditing and key management.
6. To create a copy of the JSON text, on the Key Policy tab, click **Copy**.
    
    The copied JSON text contains details about your AWS KMS key that you entered in the previous step.
7. Log in to your AWS KMS console. Paste the copied JSON text into your key policy. Make sure that it references your key ID and not an alias name, and then save your changes.
    
    For example, use `key/key_id` instead of `alias/alias_name` in your ARN.
8. In Salesforce, on the Key Management page, click **Done**.

You receive a notification that AWS KMS is now connected to Salesforce and that a Salesforce data encryption key is created. Check the connection and new data encryption key on the Key Management page.

#### See Also

- [Check the Connection to Your EKM Key](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_check_connection.htm&release=264.0.0&type=5 "You can check the connection between Salesforce and your external key management service. This information can help you troubleshoot problems when you configure your key policy.")