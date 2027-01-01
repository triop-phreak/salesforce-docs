---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a646c8303a5b8b53056762188e9c8716cab95d4b24160fb2a059a87a689d023e
title: Extract the AWS Account ID and Access Keys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_extract_aws_account_id_and_access_keys.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_extract_aws_account_id_and_access_keys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4eb52ef3ff2d8fe56927e5b1453f95077e8d97254048a6f33d3b727dc4739aa1
description: The 12-digit number known as the AWS account ID is a unique identifier for your AWS account. The AWS access keys are specific to a user. Create a user, and then use the access keys to create the external credential.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Extract the AWS Account ID and Access Keys

The 12-digit number known as the AWS account ID is a unique identifier for your AWS account. The AWS access keys are specific to a user. Create a user, and then use the access keys to create the external credential.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42637e82">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42637e85">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d42637e82 ">To enable Einstein and Contracts AI settings </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d42637e85 ">
              <p>Contracts AI Clause Designer</p>
              <p>AND</p>
              <p>Prompt Template Manager</p>
              <p>AND</p>
              <p>NLP Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Scoring Framework Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Log in to your AWS account.
2. In the **Dashboard**, copy and save the Account ID from the **AWS Account** section.
3. Click **Access management** | **Users**, and then click **Create user**.
4. Enter a user name, and then click **Next**.
5. Select **Attach policies directly**.
6. Type texttract in the search field, and then select the **AmazonTextractFullAccess** policy name.
7. Click **Next**.
8. Click **Create user**.
9. Click the user name you created.
10. Click **Create access key**.
11. Select the **Command Line interface (CLI)** use case.
12. Select **I understand the above recommendation and want to proceed to create an access key** confirmation. Click **Next**.
13. Click **Create access key**.
14. Copy and save the Access key.
    
    You can’t retrieve the access key later.
15. Click **Show**.
16. Copy and save the secret access key.
17. Click **Done**.