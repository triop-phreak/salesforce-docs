---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ec597c1c2fb8914bdb2f6ec9af0c8bf2a309d21482e4fcff826826d8df061ca
title: Create a Branded Login Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/trialforce_creating_branded_login.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.trialforce_creating_branded_login.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 741273d47b9c97c391c20a6aaf0daa258d6a17e762e3f33e086d44542fbd3f68
description: Customers typically log in to your app using the traditional login.salesforce.com site. A branded login page enables you to customize this domain and parts of this login page so you can provide a branded experience for your customers.
products:
  - Salesforce Platform
release: "264"
---
# Create a Branded Login Page

Customers typically log in to your app using the traditional `login.salesforce.com` site. A branded login page enables you to customize this domain and parts of this login page so you can provide a branded experience for your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1101e67">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1101e67 ">To manage Trialforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1101e67 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Your custom login site includes your text and company logo, and mobile-friendly versions of your login site as well.

1. Log in to your Trialforce Management Organization.
2. From Setup, enter Login Site in the Quick Find box, then select **Login Site**.
3. Click **Set Up Login Site**.
4. Select a subdomain for your login site by providing a name in the field provided. Usually, the subdomain is the name of your company.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-apps-264-0-0-production-enus/17c1ccfc-6264-476b-8fbb-142f347e282a/images/icon_note.png)
    
    Note A login domain ends with .cloudforce.com, so if your company name is “mycompany,” your login domain is mycompany.cloudforce.com.
5. Check the availability of the domain and then accept the terms of use.
6. Click **Save and Launch Editor**.
7. Use the Login Brand Editor to change how your login page looks. For additional help using the editor, click **Help for this Page**.
8. Click **Save and Close**.
9. If you're ready to make these changes available to your TSO, click **Publish**.
    
    If you decide to publish later, your changes are saved and you can edit the subdomain if you change your mind. After you publish the Login page, you can't edit the subdomain.