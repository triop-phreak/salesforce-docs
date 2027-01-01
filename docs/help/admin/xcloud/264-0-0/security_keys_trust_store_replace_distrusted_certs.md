---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a103e536d464c7343b7f67d3b4cd29e99735f9d130a6999ee8597bbe2b4e4ac
title: Replace a Distrusted Certificate
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_keys_trust_store_replace_distrusted_certs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_keys_trust_store_replace_distrusted_certs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b04889bf9c5cd0e4199a832c5928d77b3cbc8853b37688c71d3b5b2ed56a0b28
description: If your trust store contains a distrusted certificate, delete it and upload a certificate from a trusted source. Replace the certificate before connections that depend on it fail.
products:
  - Security
release: "264"
---
# Replace a Distrusted Certificate

If your trust store contains a distrusted certificate, delete it and upload a certificate from a trusted source. Replace the certificate before connections that depend on it fail.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d52480e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52480e60 ">To create, edit, and manage certificates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52480e60 ">Manage Certificates</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52480e60 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52480e60 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note The Certificate Trust Store supports Named Credentials integrations only. All other external connections rely on root certificates included in the global, Salesforce-managed trust store.

When you view your trust store, a warning banner appears that says you have one or more distrusted certificates in your trust store. Delete those certificates and replace them with a certificate from a trusted source.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&language=en_US&type=5), use the Quick Find box to find and select **Certificate Trust Store**.
2. Find the certificates that show a distrusted status.
3. Get replacement certificates from a trusted source, such as a CA that the endpoint's provider trusts.
4. [Upload](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_cert_upload.htm&release=264.0.0&type=5 "Add a certificate to your trust store by uploading it in a supported format.") the replacement certificates.
5. [Delete](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_cert_delete.htm&release=264.0.0&type=5 "When you’re notified that a certificate authority (CA) is expiring, or when your org no longer needs a certificate, manage certificate deletion appropriately.") the distrusted certificates.
6. Test the callouts and integrations that use the affected endpoint.

If someone else manages the endpoint, ask them to switch to a certificate chain that leads to a trusted root.