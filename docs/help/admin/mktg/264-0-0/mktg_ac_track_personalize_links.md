---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37f2e3ddc437f79ad1e091a8b81ac45db797a7811ed8d0a7308c84f470ee9aa4
title: Track and Personalize Links in Agentic Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_ac_track_personalize_links.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_track_personalize_links.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0515c72f4b30b6f33dfd6e603256271685ae301bc38bee0483741ac5d0e9acf
description: Add tracked links to your Agentic Content messages without formatting URLs by hand. Use merge fields to personalize tracking values per recipient, including campaign metadata beyond the profile, and preview the fully resolved URL before you send.
products:
  - Marketing
release: "264"
---
# Track and Personalize Links in Agentic Content

Add tracked links to your Agentic Content messages without formatting URLs by hand. Use merge fields to personalize tracking values per recipient, including campaign metadata beyond the profile, and preview the fully resolved URL before you send.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70953e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70953e49 ">To create or edit content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70953e49 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">any CMS workspace contributor
                role</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70953e49 ">To publish or unpublish content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70953e49 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">a CMS workspace contributor role
                of content admin or content manager</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Agentic Content, open the message you want to edit.
2. In a paragraph or heading component, select the text you want to turn into a link.
3. In the component toolbar, click **Link**.
4. In the **URL** field, enter the destination URL.
    
    The UTM Parameters section shows your org's default values.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)
    
    Note Parameters your admin locked appear as read-only.
5. To change a UTM parameter for this link only, edit its value in the field.
    
    Other links in the message continue to use the org default.
6. To add custom tracking parameters, click **Add Custom Parameter** and enter a key and value.
    
    Add up to five custom parameters per link. For example, a coupon code or a content ID.
7. To personalize a UTM or custom parameter per recipient, click the merge field icon in the parameter field and select a merge field.
    
    Merge fields can reference recipient profile fields and campaign metadata, including campaign name, campaign ID, flow name, and message name.
8. Click **Insert** to add the link to your content.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)
    
    Note For SMS, MMS, and RCS messages, select the checkbox to shorten the link when the message sends.

After adding tracked links, send a test message to confirm the resolved URL looks correct before activating your campaign.