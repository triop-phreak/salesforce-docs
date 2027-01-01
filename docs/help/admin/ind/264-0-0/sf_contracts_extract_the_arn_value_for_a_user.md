---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6dc23c34848f42fe8090b3d6aa11226c48a97e4b81f36b3da46dc2b3bbc8e9b
title: Extract the ARN Value for a User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_extract_the_arn_value_for_a_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_extract_the_arn_value_for_a_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af3087feb6e9fc11722385fd2a56fc412681b41df82f171da6c81e14aa20758f
description: To extract the ARN value, use the same user you created to extract the access keys.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Extract the ARN Value for a User

To extract the ARN value, use the same user you created to extract the access keys.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49529e82">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49529e85">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d49529e82 ">To enable Einstein and Contracts AI settings </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d49529e85 ">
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
2. Click **Access management** | **Users**, and then click the user name you created.
3. Copy and save the ARN of the user from the Summary section.
4. Click **Access management** | **Roles**, and then click **Create role**.
5. Type texttract in the Service or use case search field, and then select **Texttract**.
6. Click **Next**, and then click **Next**.
7. In the Role details section, enter a role name.
8. Click **Create role**.
9. Click **Access management** | **Roles**, and then click the role you created.
10. To attach texttract service to this role, click the **Permission tab** | **Add permissions**, and then select **Attach policies**.
11. Type texttract in the search field, and then select the **AmazonTextractFullAccess** policy name.
12. Click **Add Permissions**.