---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94dd004fea3f42dd4ac5a4066d7f9b3dceb754ddca49e77f8412b629cf68e409
title: Set Up Salesforce Single Sign-On for a Quip VPC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_vpc_sso.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_vpc_sso.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e08cee42c1b4742eea6a21c2f3356503b3b04f5b4dcdfec4c6ed6ba63107b8d
description: Set up single sign-on (SSO) access for Salesforce users on your Quip VPC allowlist.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Set Up Salesforce Single Sign-On for a Quip VPC

Set up single sign-on (SSO) access for Salesforce users on your Quip VPC allowlist.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33125e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33125e52 ">To enable Salesforce SSO</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33125e52 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

Only admins with access to <customervpcname>.tools can enable SSO in a VPC. To enable SSO, make sure that your Salesforce orgs are added to the VPC allowlist and that they are connected to your Quip site. To see what orgs are connected to Quip, log in to the Quip Admin Console. Under Settings, select **Integrations** and check the list of connected Salesforce orgs.

1. Go to <customervpcname>.tools/dynamic-settings and log in using your admin credentials.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/images/icon_note.png)
    
    Note To get the name of your VPC, contact Quip Support.
2. Search for **show\_sso\_buttons\_on\_vpc** and click the **edit icon** to change the Effective Value to True.
3. Select your cluster and click **Submit Change (PROD)**.

Your Salesforce users can now use Salesforce SSO option on the VPC login page to access documents and Salesforce integrations.