---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a53b4a2308db55e5b740526f08fef9799019ed6ab478255eda61644ac2572162
title: Install Security Update for Identity Connect 3.0.1.2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/identityconnect_install_3012_patch.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.identityconnect_install_3012_patch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d214d7b9d49a47e038dbc9692003bee3b3ac9b180299a1517e718ee03f53da50
description: If you’re using Identity Connect 3.0.1.2, install the update to fix a security issue.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Install Security Update for Identity Connect 3.0.1.2

If you’re using Identity Connect 3.0.1.2, install the update to fix a security issue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. <strong>Developer</strong> Edition includes 10 Identity Connect permission set licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69378e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69378e72 ">To install Identity Connect:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69378e72 ">Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69378e72 ">To integrate AD user accounts with Salesforce user accounts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69378e72 ">Identity Connect 3 Integration</td>

          </tr>
        </tbody>
      </table>

To install the Identity Connect 3.0.1.2 update, you must have Identity Connect 3.0.1.2 installed. This update isn’t compatible with any other version of Identity Connect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)

Note As of the Summer ‘23 release, you can upgrade to Identity Connect 7.1.5, but you can no longer download Identity Connect 2.1 or Identity Connect 3.0.X.X. We recommend that you upgrade to Identity Connect 7.1.5 as soon as possible, because it contains several security enhancements and bug fixes.

1. If Identity Connect 3.0.1.2 is running, stop the service.
2. Download and extract the Identity Connect 3.0.1.2-patch zip file.
3. Remove these .jar files from the salesforceIdConnect/bundle directory of your Identity Connect 3.0.1.2 installation.
    
    - identity-connect-saml-assertion-gen-IC3.0.1.2.jar
    - openidm-external-email-IC3.0.1.2.jar
    - openidm-external-rest-IC3.0.1.2.jar
4. Copy the corresponding .jar files from the patch to the salesforceIdConnect/bundle directory of your Identity Connect 3.0.1.2 installation.
    
    - ./bundle/identity-connect-saml-assertion-gen-IC3.0.1.2-PATCH.jar
    - ./bundle/openidm-external-email-IC3.0.1.2-PATCH.jar
    - ./bundle/openidm-external-rest-IC3.0.1.2-PATCH.jar
5. To delete the Felix cache directory in your Identity Connect 3.0.1.2 installation, use the command rm -rf salesforceIdConnect/felix-cache.
6. Restart Identity Connect 3.0.1.2 and test the service to be sure that it’s working as expected.