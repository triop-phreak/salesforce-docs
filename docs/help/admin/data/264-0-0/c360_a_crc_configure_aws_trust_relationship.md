---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 243581b03680f43533fdb3c2bcb7e1064daeaae851d551088708201f848d20dd
title: Configure an AWS Identity Provider for Clean Room Activation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_configure_aws_trust_relationship.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_configure_aws_trust_relationship.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e18561918d74635cf506be82fbe308204f820053ae3925c00cc6083e4328cd62
description: For each clean room activation collaboration invitation, configure your AWS account so that Data 360 can securely write query results to your S3 bucket, then accept the invitation in Data 360.
products:
  - Data 360
release: "264"
---
# Configure an AWS Identity Provider for Clean Room Activation

For each clean room activation collaboration invitation, configure your AWS account so that Data 360 can securely write query results to your S3 bucket, then accept the invitation in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> Edition (home org)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">You can’t receive or accept collaboration invitations in Developer Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d137409e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d137409e70 ">To accept a clean room activation invitation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d137409e70 ">
              <p>One of these permission sets: </p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Data 360 uses an AWS IAM role with an OpenID Connect (OIDC) trust policy to write collaboration results directly to the provider's S3 bucket. The provider maintains full ownership of the data — Data 360 has write-only access to the specific S3 path you configure, scoped to this collaboration only.

1. Complete the prerequisites.
    1. If you don't have access to a dedicated AWS environment, create one.
    2. In Data 360, go to the Clean Room tab and open the pending activation collaboration invitation and note these values.
        
        - **Consumer Salesforce Domain URL** — used as the identity provider URL
        - **External ID** — a unique identifier scoped to this collaboration

Set Up Your AWS Environment

1. Add Salesforce as an OpenID Connect (OIDC) identity provider.
    
    An identity provider tells AWS which external system is allowed to request access to your AWS resources. Without this step, AWS doesn't recognize tokens issued by Data 360 and rejects the connection.
    
    1. In the AWS Management Console, go to **IAM** > **Identity providers** and click **Add provider**.
    2. For the **Configure provider** field, choose **OpenID Connect**.
    3. For the **Provider URL**, enter the Consumer Salesforce Domain URL followed by `/services/connectors`.
        
        For example: `https://yourorg.my.salesforce.com/services/connectors`
    4. For **Audience**, enter the Consumer Salesforce Domain URL without any path suffix.
        
        For example: `https://yourorg.my.salesforce.com`
    5. Click **Add provider**.
2. Select or create an S3 bucket for activation results.
    
    This is the bucket where Data 360 writes the matched audience output after the consumer runs an activation query. You can use an existing bucket or create a dedicated one.
    
    Note the S3 bucket name and path — you enter this value as the **Amazon S3 URL** in Data 360, in the format `s3://your-bucket-name/optional-prefix/`.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note Data 360 appends collaboration-specific metadata to your provided path. If you provide `s3://my-results/`, the final data resides at: `s3://my-results/[Collaboration Name]/[Query Name]_[Timestamp]/[Data Files]`. Each query run creates a folder. Results are written as parquet files.
3. Create the necessary IAM roles.
    
    See [Creating a role using custom trust policies (console)](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-custom.html).
    
    On the **Add permissions** screen, add permissions that can check whether an appropriate bucket exists and can be written to. See [Amazon S3 Bucket Policies and Permissions](https://help.salesforce.com/s/articleView?id=c360_a_s3_bucket_policies.htm&language=en_US&type=5) for the permission policies you can apply to the role.
    
    Copy the Amazon Resource Name (ARN) of the IAM role. You enter this value in the Accept Clean Room Collaboration Invitation wizard.
4. Apply the trust policy to the IAM role.
    
    In the **Custom trust policy** section, click **Edit trust policy** and replace the existing JSON with the following template.
    
    ```json
    {
      "Version": "2012-10-17",
      "Statement": [
        {
          "Effect": "Allow",
          "Principal": {
            "Federated": "arn:aws:iam::[YOUR_ACCOUNT_ID]:oidc-provider/[SALESFORCE_CONSUMER_URL]/services/connectors"
          },
          "Action": "sts:AssumeRoleWithWebIdentity",
          "Condition": {
            "StringEquals": {
              "[SALESFORCE_CONSUMER_URL]/services/connectors:sub": "[EXTERNAL_ID]"
            }
          }
        }
      ]
    }
    ```
    
    Replace the placeholders with the following values.
    
      
    | Placeholder | Required Value | Where to find the Value |
    | --- | --- | --- |
    | `<YOUR_ACCOUNT_ID>` | Your 12-digit AWS account ID. | Top-right menu in the AWS console. |
    | `<SALESFORCE_CONSUMER_URL>` | The Consumer Salesforce Domain URL without `https://`. For example: `yourorg.my.salesforce.com`. | **Consumer Salesforce Domain URL** on the Data 360 invitation screen. This value appears in two places in the policy — the Principal ARN and the Condition key. |
    | `<EXTERNAL-ID>` | The External ID value. | **External ID** on the Data 360 invitation screen. |
5. Before returning to Data 360, confirm that you have these values from AWS — you enter them in the acceptance wizard.
    
     
    | Value | Where to find it in AWS |
    | --- | --- |
    | Amazon IAM Role ARN | The Role ARN you copied when creating the IAM role in step 3 |
    | Amazon S3 URL | The S3 bucket path from step 2, in the format `s3://your-bucket-name/optional-prefix/` |

Accept the Collaboration Invite in Data 360

1. Return to the Accept Clean Room Collaboration Invitation screen in Data 360 and complete the standard acceptance steps: select a data space and create a mapped template.
2. In the **AWS Trust Relationship** section, verify that the **External ID** and **Consumer Salesforce Domain URL** values shown on screen match what you used in the trust policy in AWS.
    
    These values are read-only — they're shown here so that you can confirm that your AWS setup is correct before proceeding.
3. In the **AWS Connection Settings** section, enter the values you noted at the end of Step 2.
    
    - **Amazon IAM Role ARN** — the ARN of the role you created
    - **Amazon S3 URL** — the S3 path where results are written
4. Click **Test Connection**.
    
    Data 360 verifies the OIDC trust, IAM permissions, and S3 path access. If the test fails, check that:
    
    - The `sub` condition in the trust policy exactly matches the **External ID** shown on screen.
    - The OIDC provider URL and Audience in AWS match the **Consumer Salesforce Domain URL** from the invitation.
    - The `<CONSUMER-DOMAIN>` placeholder in the trust policy doesn't include `https://`.
    - The IAM role ARN is correct and the role has S3 write permissions.
5. Click **Next** and accept the invitation.