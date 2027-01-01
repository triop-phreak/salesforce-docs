---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df4adbea30520c652a6cc86b0a41865161559e19e69dd0f3311299870bd6a986
title: Capture Open Time Email Campaign URLs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_email_campaign_url.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_email_campaign_url.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b3e56d5edfa15b4bbd46c386b25b9f1b0207b1e8e2cad1f4e28a4a19da91431
description: Use URLs from Open Time Email campaigns to import item images or link to catalog items in externally-managed email campaigns. For some email marketing services, you can use only the URLs from your Open Time Email campaign, and not the entire HTML code block generated using Personalization.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Capture Open Time Email Campaign URLs

Use URLs from Open Time Email campaigns to import item images or link to catalog items in externally-managed email campaigns. For some email marketing services, you can use only the URLs from your Open Time Email campaign, and not the entire HTML code block generated using Personalization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15448e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15448e38 ">To capture a URL:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15448e38 ">A role with Campaign Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

Create an Open Time Email campaign and generate the block of HTML code that you use in your existing email marketing service to add personalized content for each recipient.

Rather than copy all the generated HTML code, you can select specific URLs and embed them in your email template.

1. In the **Channels & Campaigns** section of the main navigation, select **Email** | **\> Open Time Campaigns.**
2. Select the email campaign and click **Edit**.
3. Click **Simulate**.
4. Click **Show HTML**.
5. To resize the HTML window, use the resize handle at the bottom right.
6. Locate the <a> and <img> tags for each content block in the HTML code. The <a> tag indicates an item, and the <img> tag indicates an image.
7. Copy the URL from within each tag and replace:
    
    1. The number in the middle section of the URL (such as /1/) with the item’s product number.
    2. The value after ?userId= with the unique ID of the recipient.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note The string after ?userId= is for simulation purposes only so don’t copy it into the email template in your email marketing service.
8. Insert the modified URLs into your email campaign where necessary.
9. When you finish, click **X** to close the **Simulating** dialog in Personalization.
10. To see sample HTML and the URLs to copy from it, refer to the developer documentation article for [Capture an Open Time Email Campaign URL](https://developer.salesforce.com/docs/marketing/personalization/guide/capture-email-campaign-url.html?q=email%20campaign).