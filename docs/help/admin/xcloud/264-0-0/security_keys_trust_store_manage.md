---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 781c3e983183d865b314410395a1cba4a070e46d9610ccbba4c7d0b137412bcb
title: Manage Your Certificate Trust Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_keys_trust_store_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_keys_trust_store_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a96dd682f8f8c5fd21c7dea5ec37ca74318b58ee6e6b4785ab60ec60ddcb039
description: Use the Certificate Trust Store to maintain a repository of root certificates for validating inbound TLS connections (not inbound mTLS). The Certificate Trust Store is tied to your individual Salesforce org and isn’t shared with others. By managing your own trust store, you can ensure that integrations align with your specific security and compliance requirements.
products:
  - Security
release: "264"
---
# Manage Your Certificate Trust Store

Use the Certificate Trust Store to maintain a repository of root certificates for validating inbound TLS connections (not inbound mTLS). The Certificate Trust Store is tied to your individual Salesforce org and isn’t shared with others. By managing your own trust store, you can ensure that integrations align with your specific security and compliance requirements.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note

The Certificate Trust Store supports Named Credentials integrations only. All other external connections rely on root certificates included in the global, Salesforce-managed trust store.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d39399e62">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39399e62 ">To create, edit, and manage certificates:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39399e62 ">Manage Certificates</td>

        </tr>
      </tbody>
    </table>

- **[Established Practices for Managing Root Certificates](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_best_practices_for_managing_certs.htm&release=264.0.0&type=5)**  
    Root certificates are the essential trust anchors for your org’s encrypted integrations. Before configuring your Certificate Trust Store, learn how to maintain the integrity of your connections.
- **[Upload a Root Certificate](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_cert_upload.htm&release=264.0.0&type=5)**  
    Add a certificate to your trust store by uploading it in a supported format.
- **[Download a Root Certificate](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_cert_download.htm&release=264.0.0&type=5)**  
    Download a certificate to inspect, audit, backup, share with a partner or vendor, or import into another environment (for example, prod → sandbox).
- **[Delete a Root Certificate](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_cert_delete.htm&release=264.0.0&type=5)**  
    When you’re notified that a certificate authority (CA) is expiring, or when your org no longer needs a certificate, manage certificate deletion appropriately.
- **[Distrusted Certificates in Tenant Trust Stores](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_trust_store_distrusted_certs.htm&release=264.0.0&type=5)**  
    If you upload root Certificate Authority (CA) certificates to your trust store, Salesforce can stop trusting some of them. Salesforce blocks, ignores, and flags distrusted certificates so that connections don't validate against roots that the industry no longer trusts.