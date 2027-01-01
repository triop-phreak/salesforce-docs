---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 880f73530fb2ff68abd19da6e49396a960f40700b606c1b9670c599691d7200b
title: Check the Connection to Your EKM Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_ekm_check_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_check_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7ecc2061e8cba344c56532ca82f9c08c6197b99d087a50e810a3712184f4740
description: You can check the connection between Salesforce and your external key management service. This information can help you troubleshoot problems when you configure your key policy.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Check the Connection to Your EKM Key

You can check the connection between Salesforce and your external key management service. This information can help you troubleshoot problems when you configure your key policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption, and the External Key Management Service. Data 360 customers must also have the Platform Encryption for Consumption license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111859e67">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111859e67 ">To generate, destroy, export, import, upload, and configure
              tenant secrets and customer-supplied key material:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111859e67 ">Manage Encryption Keys</td>

          </tr>
        </tbody>
      </table>

Before you can check a key connection, you must [set up a key policy](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_encrypt.htm&release=264.0.0&type=5 "An encryption policy is your plan for encrypting data with Shield Platform Encryption. You can choose how you want to implement it. For example, you can encrypt the entire transactional database using Database Encryption. If you want advanced key management, you can use field-level encryption to encrypt individual fields and apply different encryption schemes to those fields. Or you can choose to encrypt other data elements such as files and attachments, data in Chatter, or search indexes. Remember that encryption is not the same thing as field-level security or object-level security. Put those controls in place before you implement your encryption policy.").

Check the connection anytime you want to verify an accessible connection.

1. From Setup, in the Quick Find box, enter Platform Encryption, and then select **Key Management**.
2. In the External Key Inventory table, click **Details**.
3. In the KMS Connection Status section, click **Check**.
    
    You see details about your connection, such as whether the connection is successful and the unique key identifier used. If the connection is unsuccessful, you see an error that explains what went wrong. Use the information in this error to correct the issue.
4. If a key is listed as Unavailable, click **Retry**.
    
    This calls out to AWS to check whether the key works now and, if so, update the state.