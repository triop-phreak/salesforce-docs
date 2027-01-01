---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 421362bca1619bd0fe21969d65e402aef812f579bae80d9a7e6122fe6240fd4d
title: Download a User Authentication Certificate
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_certificate_based_auth_download.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_download.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7db10384f45c7171aba0128d6af0bdc0660a3b3a70064b5cee99f2669384c93
description: You can download the PEM-encoded X.509 digital certificate previously uploaded to your org.
products:
  - Security
release: "264"
---
# Download a User Authentication Certificate

You can download the PEM-encoded X.509 digital certificate previously uploaded to your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience in <strong>All</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82691e35">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82691e35 ">To upload user certificates for authentication:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82691e35 ">Manage Internal Users</td>
          </tr>
        </tbody>
      </table>

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **User Authentication Certificates**.
2. Click the user authentication certificate to download.
3. Click **Download Certificate**.
    
    ![Download a user authentication certificate](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/sso/security_cert_based_auth_download.png)

#### See Also

- [View Details About User Authentication Certificates](https://help.salesforce.com/s/articleView?id=xcloud.security_certificate_based_auth_view.htm&release=264.0.0&type=5 "You can view all user authentication certificates uploaded for your org, and you can view certificates assigned to a single user. From these views, you can see when the certificates were uploaded and when they expire. You can also rename and delete certificates.")