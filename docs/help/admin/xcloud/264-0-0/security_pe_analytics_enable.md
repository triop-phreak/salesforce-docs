---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 213da28b0b52818168cfc06442c4873045f3983413a03138c9cddbd6a83eb7b2
title: Encrypt CRM Analytics Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_analytics_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_analytics_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abc817c38843c8ca46f42e6def4bd478971c57261e49f1950bc72f6564b17938
description: To get started with CRM Analytics Encryption, generate a tenant secret with Shield Platform Encryption. After you generate a CRM Analytics tenant secret, CRM Analytics Encryption uses the Shield Platform Encryption key management architecture to encrypt your CRM Analytics data.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Encrypt CRM Analytics Data

To get started with CRM Analytics Encryption, generate a tenant secret with Shield Platform Encryption. After you generate a CRM Analytics tenant secret, CRM Analytics Encryption uses the Shield Platform Encryption key management architecture to encrypt your CRM Analytics data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available as an add-on subscription in: <strong>Enterprise </strong>, <strong>Performance </strong>, and <strong>Unlimited </strong>Editions. Requires purchasing CRM Analytics Platform and either Salesforce Shield or the Platform Encryption add-on.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic and Lightning Experience.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88096e70">User Permissions Needed
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88096e70 ">To view setup:
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88096e70 ">View Setup and Configuration
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88096e70 ">To manage key material:
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88096e70 ">Manage Encryption Keys
            </td>

          </tr>
        </tbody>
      </table>

You must be approved by the CRM Analytics Encryption Product Manager to use CRM Analytics Encryption. To request access, file a case with Salesforce Customer Support.

To learn about CRM Analytic’s key management architecture, read [Strengthen Your Data's Security with Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_overview.htm&release=264.0.0&type=5 "Shield Platform Encryption gives your data a whole new layer of security while preserving critical platform functionality. You can encrypt sensitive data at rest, not just when transmitted over a network, so your company can confidently comply with privacy policies, regulatory requirements, and contractual obligations for handling private data.") .

1. From Setup, in the Quick Find box, enter Platform Encryption , and then select **Key Management** .
2. In the Key Management Table, select **Analytics** .
3. Generate a tenant secret or upload key material.
4. From Setup, in the Quick Find box, enter Encryption Settings , and then select **Encryption Settings** .
5. In the Encryption Policy section, select **Encrypt CRM Analytics** .
    
    New datasets in CRM Analytics are now encrypted.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note Data that was in CRM Analytics before encryption was enabled isn’t encrypted. If preexisting data is imported from Salesforce objects through the dataflow, the data becomes encrypted on the next dataflow run. Other preexisting data, such as CSV data, must be reimported to become encrypted. Although preexisting data isn’t encrypted, it’s still accessible and fully functional in its unencrypted state when encryption is enabled.

#### See Also

- [Learn About Encrypting CRM Analytics Data](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_crm_analytics_about.htm&release=264.0.0&type=5 "CRM Analytics reports and dashboards sometimes contain confidential business insights, personally identifiable information, or other sensitive data. With Shield Platform Encryption, you can encrypt your CRM Analytics datasets at rest, maintaining compliance and enhancing your data security.")
- [Generate a Tenant Secret with Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ui_setup.htm&release=264.0.0&type=5 "For new customers and admins setting up field-level encryption, generate your first probabilistic and deterministic tenant secrets from the Encryption Settings page. You can also generate any tenant secret from the Key Management page.")