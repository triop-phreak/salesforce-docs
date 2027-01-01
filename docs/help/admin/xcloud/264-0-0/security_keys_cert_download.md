---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f5335b85649e810ff4604824629dfa1b8e24ce59997706bd8acad619ef764cb
title: Download a Root Certificate
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_keys_cert_download.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_keys_cert_download.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 844b34109837f756639cb057615676faa92970a15a60bc583e28d5930cac1962
description: Download a certificate to inspect, audit, backup, share with a partner or vendor, or import into another environment (for example, prod → sandbox).
products:
  - Security
release: "264"
---
# Download a Root Certificate

Download a certificate to inspect, audit, backup, share with a partner or vendor, or import into another environment (for example, prod → sandbox).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d77599e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77599e60 ">To create, edit, and manage certificates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77599e60 ">Manage Certificates</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77599e60 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77599e60 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note The Certificate Trust Store supports Named Credentials integrations only. All other external connections rely on root certificates included in the global, Salesforce-managed trust store.

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Certificate Trust Store**.
2. From the Action menu of the certificate you want to download, select **Download Certificate**.
    
    The certificate downloads to your local folder.