---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69f205ae26893b3b873d50d2a90b8f619d2c210986c072660e8727b7f56815b7
title: Delete a Root Certificate
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_keys_cert_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_keys_cert_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ff3e7d8997e13acdebd6f309031eed33ff44df73e442f732a0b5e58c965ece0
description: When you’re notified that a certificate authority (CA) is expiring, or when your org no longer needs a certificate, manage certificate deletion appropriately.
products:
  - Security
release: "264"
---
# Delete a Root Certificate

When you’re notified that a certificate authority (CA) is expiring, or when your org no longer needs a certificate, manage certificate deletion appropriately.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d32770e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32770e60 ">To create, edit, and manage certificates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32770e60 ">Manage Certificates</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32770e60 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32770e60 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note The Certificate Trust Store supports Named Credentials integrations only. All other external connections rely on root certificates included in the global, Salesforce-managed trust store.

Disposing expiring certificates in the right way helps prevent service disruptions due to inadequate security coverage. Before you delete a certificate, if needed, upload a replacement for the certificate you’re going to delete.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Certificate Trust Store**.
2. From the Action menu of the certificate you want to delete, select **Delete Certificate**.
3. In the confirmation dialog box, type "Delete this certificate" in the validation text box.
4. Click **Delete**.