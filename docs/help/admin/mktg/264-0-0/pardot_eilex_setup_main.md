---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08aa4e72806055b32b5e395959a785a6a24ad9278275433037f8a859a79d1a73
title: Set Up Enhanced Email in Account Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_eilex_setup_main.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_setup_main.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ca2a24e80b05fd8819fe8d0f7e75c940eaa47af8e2aca648a2c3a391f6a4e8f
description: To set up the enhanced email experience for interactive and engaging email design, we recommend that a Salesforce admin and an Account Engagement admin work together.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Set Up Enhanced Email in Account Engagement

To set up the enhanced email experience for interactive and engaging email design, we recommend that a Salesforce admin and an Account Engagement admin work together.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>any Account Engagement Edition</span> with Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69844e72">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69844e72 ">To connect <span>Account Engagement</span> and Salesforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69844e72 ">
            <p>Customize Application</p>
            <p style="margin-bottom:0;">AND</p>
            <p style="margin-bottom:0;">Modify All Data</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69844e72 ">To connect campaigns:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69844e72 ">
            <p><span>Account Engagement Administrator role</span></p>
            <p style="margin-bottom:0;">AND</p>
            <p style="margin-bottom:0;">B2B Marketing Automation App permission set license</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69844e72 ">To configure Digital Experiences:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69844e72 ">
            <p>Modify All Data </p>
            <p style="margin-bottom:0;">OR</p>
            <p style="margin-bottom:0;"> Create CMS Workspaces and Channels</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Access to workspaces and channels in Digital Experiences is included with any Salesforce edition that supports Account Engagement.

1. **[Prerequisites for Setting Up Enhanced Email](https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_setup_prereq.htm&release=264.0.0&type=5)**  
    Using the enhanced email experience in Account Engagement relies on a few other features.
2. **[Assign Admin Permissions for Enhanced Email](https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_setup_admin_perms.htm&release=264.0.0&type=5)**  
    Make sure that the person configuring enhanced email in Account Engagement has the appropriate access. You can quickly create a permission set with the necessary permissions on the Content Setup page. A Salesforce admin is best equipped to assign the permissions that are required.
3. **[Assign User Permissions for Enhanced Email](https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_setup_user_perms.htm&release=264.0.0&type=5)**  
    To give users access to the Email Content object and to Salesforce Digital Experiences, assign permissions. A Salesforce admin is best equipped to assign the required permissions.
4. **[Create a Domain for Enhanced Email](https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_setup_domain.htm&release=264.0.0&type=5)**  
    Stored images used for your emails are associated with a domain you manage. Enhanced email requires a domain that’s configured using a content delivery network (CDN) over HTTPS. Select any verified domain that meets that criteria.
5. **[Configure Digital Experiences for Enhanced Email](https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_setup_cms.htm&release=264.0.0&type=5)**  
    When you send enhanced email with Account Engagement, you can use the Digital Experiences app as a unified image repository. Digital Experiences offers a CMS workspace where you can save files and control user access and a CMS channel where those files can be published. When you use Digital Experiences with enhanced email, the images published to your channel become available while marketers are building emails.