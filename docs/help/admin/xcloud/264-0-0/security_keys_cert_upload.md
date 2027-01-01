---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cb22e24872abd37deb5fe0ce866aa155d3b55ae21cc80a9694f0f524b2eb262
title: Upload a Root Certificate
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_keys_cert_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_keys_cert_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9453a97b608b96aad6f9f99851a9b7d045eef16379de819434ce32cd8d5bf889
description: Add a certificate to your trust store by uploading it in a supported format.
products:
  - Security
release: "264"
---
# Upload a Root Certificate

Add a certificate to your trust store by uploading it in a supported format.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d66975e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66975e60 ">To create, edit, and manage certificates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66975e60 ">Manage Certificates</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66975e60 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66975e60 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note The Certificate Trust Store supports Named Credentials integrations only. All other external connections rely on root certificates included in the global, Salesforce-managed trust store.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Certificate Trust Store**.
2. Select **New Certificate**.
3. Enter a unique name.
    
    Salesforce admins primarily use this name when they view certificates.
4. Upload or drop a root certificate file in either .pem or .der format.
    
    If you see an error toast that says Salesforce doesn't trust the certificate, upload a trusted certificate instead. See [Replace a Distrusted Certificate](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_trust_store_replace_distrusted_certs.htm&release=264.0.0&type=5 "If your trust store contains a distrusted certificate, delete it and upload a certificate from a trusted source. Replace the certificate before connections that depend on it fail.").
5. Save your work.
    
    After you upload the certificate, the status of the certificate changes to Active and you can use it.