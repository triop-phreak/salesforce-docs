---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d6b20a1a8c285c550ec507517896eb1364bd40f3e4153f8386055ad33d0b061
title: Create an Enhanced Landing Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_lps_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_lps_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09abb0f6fbcd5b69c4e2195fd36dafc9782f0c45faf32f0af55b730ee925d1dd
description: "When you create an enhanced landing page, you associate it with a campaign and then edit the content. Drag in templates from the Layout section to quickly insert rows and columns. Then you can add these component types: Image, Pardot Form, Rich Text, Button, and HTML."
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create an Enhanced Landing Page

When you create an enhanced landing page, you associate it with a campaign and then edit the content. Drag in templates from the Layout section to quickly insert rows and columns. Then you can add these component types: Image, Pardot Form, Rich Text, Button, and HTML.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81709e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81709e56 ">To edit an enhanced landing page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81709e56 ">Access Drag-And-Drop Builder</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81709e56 ">To add images from Salesforce CMS:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81709e56 ">Digital Experiences app assignment</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

1. In Account Engagement Lightning App, open the Landing Pages tab and then click **New**.
    
    If you don’t see this tab, check the More tab or edit your toolbar to include it.
2. Enter a name and campaign, and then save.
3. To make the landing page available at a URL that you choose, enter a vanity URL.
4. To redirect viewers if the landing page is ever removed, enter a secure, absolute URL in the Unpublished Redirect URL field.
5. To add content to the landing page, click **Edit in Builder**.
6. Add or drag in a prebuilt layout from the Layouts list.
7. Click an item in the Components list and drag it into the canvas.
8. Use the editing pane to customize the content and style of each component.
9. Save your work.

The landing page now appears on the Landing Pages list view in Draft status. To publish your changes, return to the record view and click **Publish**.

- **[Use Custom Code with Enhanced Landing Pages](https://help.salesforce.com/s/articleView?id=mktg.pardot_lps_use_custom_code.htm&release=264.0.0&type=5)**  
    To further customize landing pages, you can add custom code, including script, style, comment, noscript, and link tags to the header and footer code. You can also copy, edit, or remove code at any time. The header and footer code blocks are available on the Settings tab of an enhanced landing page record.
- **[Style Account Engagement Forms on Enhanced Landing Pages](https://help.salesforce.com/s/articleView?id=mktg.pardot_lps_style_forms.htm&release=264.0.0&type=5)**  
    You can adjust the colors, fonts, and other styles of an Account Engagement form in the editing panel of the enhanced landing page builder. The styles that you add here apply to the landing page only and don’t overwrite the form record’s original styles.
- **[Using Form Styles with Enhanced Landing Pages](https://help.salesforce.com/s/articleView?id=mktg.pardot_lps_style_forms_using.htm&release=264.0.0&type=5)**  
    You can customize styles on the form component in enhanced landing pages. Make sure that you’re familiar with the relationship between Account Engagement form records and enhanced landing pages before you get started.

#### See Also

- [Create a Vanity URL for Assets](https://help.salesforce.com/s/articleView?id=mktg.pardot_content_vanity_url.htm&release=264.0.0&type=5 "You can assign a vanity URL on different marketing assets. Open a landing page, file, custom redirect, or email preference center page in Account Engagement to customize its vanity URL.")