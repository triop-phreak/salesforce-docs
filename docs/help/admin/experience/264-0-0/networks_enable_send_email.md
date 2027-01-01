---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c78513f65e8cdfdb1e33aa50d218a2ad85ec075b760036ec3182bb42a506676c
title: Send Emails to Leads and Contacts from an Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_enable_send_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_enable_send_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 949bffd4f319f318431c042f25e97c4f6721ffd9a3dcdabeb69853fd3291d43a
description: Enable the Send Email button, so partner and customer users can send emails to leads and contacts from their Aura or Salesforce Tabs + Visualforce site.
products:
  - Experiences
release: "264"
---
# Send Emails to Leads and Contacts from an Experience Cloud Site

Enable the Send Email button, so partner and customer users can send emails to leads and contacts from their Aura or Salesforce Tabs + Visualforce site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura and Visualforce sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92201e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92201e79 ">To manage external users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92201e79 ">Manage External Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92201e79 ">To create, edit, and delete profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92201e79 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. Click **Edit** next to the Partner or Customer user profile.
2. Scroll down to General User Permissions and select **Send Email**.
3. Save your changes.
4. From Object Manager, enter Contact in the Quick Find box. Select **Contacts** | **Page Layouts** | **Contact Page Layouts**.
5. Add the Activity History related list to the page layout.
6. Add the Email action to Salesforce Mobile and Lightning Experience Actions.
7. Save your changes.
8. Repeat steps 4–7 for Leads.
9. To enable partner or customer site users to send emails to groups of leads, contacts, or campaign members, click **Edit** next to their user profile.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note Users with Customer Community licenses can't send emails.
10. Select **Send Email**, **Mass Email**, and **Allow sending of List Emails**, from General User Permissions.
11. Repeat steps 4–7.