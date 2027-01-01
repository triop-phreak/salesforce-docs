---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9f3cc09998aae4c6a311514cc63bb2c4370186cc6cf85e1ce840cfeb6069ae2
title: Add Videos to a Custom Field Using the HTML Editor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/fields_using_html_editor_videos.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.fields_using_html_editor_videos.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2414c18fdbf016313589946f18ad924e8d36840b994d810b760e2d4710bd3e2
description: To embed a video, use the HTML editor to paste the element as an <iframe> from a video site.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Add Videos to a Custom Field Using the HTML Editor

To embed a video, use the HTML editor to paste the element as an <iframe> from a video site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d204132e74">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d204132e74 ">To create or change custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d204132e74 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Copy the `<iframe>` element from the site where your video is hosted.
2. Paste your code into the HTML editor by clicking one of the buttons.
    
     
    | Button | Description |
    | --- | --- |
    | ![Embed Multimedia button on HTML Editor](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/HTML_Embed_Multimedia.png) | Lets you paste the `<iframe>` element into a text box on the Embed Multimedia Content dialog box. The frame and its contents are added to the editor window. |
    | ![Source button on HTML editor](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/HTML_Source.png) | Lets you paste the `<iframe>` element directly into the HTML code. |
3. Click **Save**.

Keep these considerations in mind when you embed a video.

- If you run into problems embedding videos, check your browser security settings. Some browsers block iframe elements.
- Embedded videos are removed from emails when you insert Knowledge articles into case emails.
- You can't send embedded videos via email.

#### See Also

- [Rich Text Editor](https://help.salesforce.com/s/articleView?id=platform.fields_using_html_editor.htm&release=264.0.0&type=5 "Use the rich text editor to format text in custom fields with the rich text area type. You can also use the rich text editor in many other features, such as Chatter publisher and groups.")