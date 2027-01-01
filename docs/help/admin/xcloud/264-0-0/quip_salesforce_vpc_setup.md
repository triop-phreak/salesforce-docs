---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8dfaf2486b23645acdea40346da61b6338b4ae83ab4a7bfae96d4700035c974
title: Connect Quip VPC to Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_salesforce_vpc_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_salesforce_vpc_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42784e883265df5d27db88ac8375872fede89627f48a966eaa7b423cef80fece
description: Connect your Quip VPC site to Salesforce to get your users in sync, use Quip Lightning components, and more, all while keeping your data secure.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Connect Quip VPC to Salesforce

Connect your Quip VPC site to Salesforce to get your users in sync, use Quip Lightning components, and more, all while keeping your data secure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17117e36">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17117e36 ">To set up Quip in VPC:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17117e36 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Only a Quip admin and a Salesforce admin can complete the Quip integration setup.

1. From Setup, in the Quick Find box, enter Quip, and then select **Quip (Salesforce Anywhere)**.
2. Click **Get Started**.
3. To connect your Quip VPC site, choose to connect an existing site.
4. Use your Quip site’s Client ID and Client Secret. To find your Quip Client ID and Client Secret, log in to the Quip Admin Console. Under Settings, select **Integrations**, and view your Salesforce API Key.
5. In Salesforce, enter your Client ID and Client Secret.
6. Under Authorize Endpoint URL, enter https://platform.<customervpcname>.onquip.com/1/oauth/login.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/images/icon_note.png)
    
    Note Not all VPCs use the same Authorize Endpoint and Token Endpoint URL structures. To get your VPC’s specific URLs, contact Quip Support.
7. Under Token Endpoint URL, enter https://platform.<customervpcname>.onquip.com/1/oauth/access\_token.
8. Assign permissions to give your team access to Quip.
9. **Optional:** To see documents and spreadsheets in Global Search, validate and sync the external data source. Click **Go To External Data Source** and click **Validate and Sync** on the External Data Source page. If the Quip external data source is pending, click **Edit**, then **Validate and Sync.**

To check that your Quip VPC site is successfully connected to Salesforce, contact Quip Support. After the setup is complete, get the most out of your Quip integration with Quip Lightning components, live Salesforce data in Quip, and more.