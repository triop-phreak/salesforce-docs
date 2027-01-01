---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e4ebbe9882bb19e9a455c680ecf71d756997e7f57c2d9905bf34a13b316e26a
title: Audit an EKM Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_ekm_auditing_an_ekm_key.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_auditing_an_ekm_key.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4623ef7167804635fe1f4082d9f6eee9a02f7a1aab5fc5a4dd226c669ca1c60c
description: In this context, auditing means examining the details about the EKM key, such as when it was last modified. You can also view each external key’s unique policy.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Audit an EKM Key

In this context, auditing means examining the details about the EKM key, such as when it was last modified. You can also view each external key’s unique policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption, and the External Key Management Service. Data 360 customers must also have the Platform Encryption for Consumption license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d157530e67">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d157530e67 ">To generate, destroy, export, import, upload, and configure
              tenant secrets and customer-supplied key material:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d157530e67 ">Manage Encryption Keys</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Platform Encryption, and then select **Key Management**.
2. In the External Key Inventory, click **Details**.

For a list of past actions taken on the key management page, visit Setup Audit Trail.

#### See Also

- [Monitor Setup Changes with Setup Audit Trail](https://help.salesforce.com/s/articleView?id=xcloud.admin_monitorsetup.htm&type=5&language=en_US)