---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e20e730e903ed33a5bee982329f8a57066e055dcc4a065b1eda48708c096e178
title: EKM Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_ekm_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 404431020f34afbceb249a6a910b7534488bd62696c8fa4dcf090365510a0e8c
description: To use EKM, you must create a data encryption key (DEK) of sufficient strength in a supported external key management service. You should also check that an external application can communicate with the key service to securely retrieve the DEK.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# EKM Prerequisites

To use EKM, you must create a data encryption key (DEK) of sufficient strength in a supported external key management service. You should also check that an external application can communicate with the key service to securely retrieve the DEK.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption, and the External Key Management Service. Data 360 customers must also have the Platform Encryption for Consumption license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62992e71">User
            Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62992e71 ">To generate, destroy, export, import, upload, and configure
            tenant secrets and customer-supplied key material:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62992e71 ">Manage Encryption Keys</td>

        </tr>
      </tbody>
    </table>

Salesforce EKM supports [AWS Key Management Service](https://docs.aws.amazon.com/kms/latest/developerguide/overview.html) key material only. Refer to the AWS KMS documentation for information about creating, accessing, and [managing keys](https://docs.aws.amazon.com/kms/latest/developerguide/getting-started.html) in AWS.

## AWS KMS Key Requirements

Before you configure your connection in Salesforce, create your key material in AWS KMS. Salesforce requires:

- Symmetric key type
- Single region (MultiRegion = False)
- An ARN that’s in the same AWS region as the current Hyperforce instance within which your core org resides.

Make sure that you can access key material in both Salesforce and AWS KMS.

Exercise careful accounting between the Salesforce Key Management Setup page and the AWS KMS dashboard. AWS KMS has no information about the status of Salesforce EKM secrets.

#### See Also

- [Check the Connection to Your EKM Key](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_check_connection.htm&release=264.0.0&type=5 "You can check the connection between Salesforce and your external key management service. This information can help you troubleshoot problems when you configure your key policy.")
- [Key Coordination Policy Setup](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_set_up_key_coord_policy.htm&release=264.0.0&type=5 "Track the status of both the external KMS key and the Salesforce EKM key that depends on it.")