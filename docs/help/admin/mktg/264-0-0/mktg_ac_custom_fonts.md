---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f93f405749d5c7a6f23741254e5f848a3e15587b726c85c371adf2932b76294
title: Add Custom Fonts in Agentic Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_ac_custom_fonts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_custom_fonts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c73300feb51ce85ce3ed2bda5e7e6654f37ccc609dff49b5ddc9f10ece8f02f1
description: Keep your brand’s typography consistent across Agentic Content by uploading a font file or adding a web-hosted font URL. Save a font once and apply it to any content from the font picker.
products:
  - Marketing
release: "264"
---
# Add Custom Fonts in Agentic Content

Keep your brand’s typography consistent across Agentic Content by uploading a font file or adding a web-hosted font URL. Save a font once and apply it to any content from the font picker.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48498e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48498e49 ">To create or edit content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48498e49 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">any CMS workspace contributor
                role</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48498e49 ">To publish or unpublish content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48498e49 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">a CMS workspace contributor role
                of content admin or content manager</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Agentic Content, open **Assets**.
2. In the Fonts section, select **Add Font**.
3. Add your font using one of these methods:
    
    - Upload a font file: Select **Upload**, then select your font file from your computer.
    - Use a web-hosted font: Select **Web-Hosted URL**, then paste the URL for your font.
    
    ![Add assets dialog showing Import from CMS and Upload tabs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_ac_custom_fonts.png)
4. Enter a name for the font and save your changes.
    
    The font appears in the Fonts section and is available to apply in any content you create.
5. To apply the font in your content, open a content item in Agentic Content, select the text you want to format, and choose the font from the font picker.

Custom web font rendering depends on your recipient's client. If their client doesn't support custom fonts, it displays your fallback font instead.

Custom font support by email client  
| client | Custom font support |
| --- | --- |
| Apple Mail (macOS) | Supported |
| iOS Mail (iPhone / iPad) | Supported |
| Outlook for Mac | Supported |
| Samsung Mail (Android) | Supported |
| Mozilla Thunderbird | Supported |
| AOL Mail (web) | Supported |
| Gmail (web, Android, iOS) | Not supported |
| Outlook.com / Outlook Web | Not supported |
| Outlook on Windows (2007–2019, 365) | Not supported |
| Yahoo Mail (web + apps) | Not supported |
| Android default mail (non-Samsung) | Not supported |