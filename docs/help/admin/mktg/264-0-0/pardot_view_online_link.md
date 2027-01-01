---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 213168a774e3274f5f643380458caf0b30a5054d14533704b702ea7312fda63f
title: Provide an Online Version of an Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_view_online_link.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_view_online_link.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e04851397fdee07f4bcb6da05d61fc60211d86a590e952de42a1d3cc19629cfa
description: Use the View Online link to provide an online version of your email that your recipients can view in their browser.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Provide an Online Version of an Email

Use the View Online link to provide an online version of your email that your recipients can view in their browser.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

When adding a View Online link, keep these considerations in mind:

- When a prospect clicks the View Online link, the variable tags are populated with the values that are in the prospect’s record when the link is clicked.
- The web version displays the HTML version of the email message, even if the prospect received the text version of the email.
- Inbox integrations, such as Engage for Gmail, don’t support View Online links.
- If the primary tracker domain differs from the tracker domain selected for sending an email, the View Online link uses the primary tracker domain.
- The View Online merge field can't be used in the URL section of the link builder. To add the View Online link to an email, select the View Online Merge Field found in the Other category.

1. Open an email in the Content Editor.
2. Click **Merge Field** | **Other** | **View Online**.
    
    ![View Online merge field in the email builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/mcae_view_online_tag.png)
3. To test a View Online link, send the email to a test list from the Send tab. The link doesn’t populate when you send it from the Test tab.

#### See Also

- [Create an Email Test List](https://help.salesforce.com/s/articleView?id=mktg.pardot_create_email_test_list.htm&release=264.0.0&type=5 "Use test lists to send your team the email that you’re working on before sending it to prospects. You can see how your merge fields populate and ensure that links are rewritten properly.")
- [Preview and Test Classic Emails](https://help.salesforce.com/s/articleView?id=mktg.mcae_classic_email_testing.htm&release=264.0.0&type=5 "The classic email builder in Account Engagement includes tools to preview and test your email. You can send to test email lists, send individual test emails, and generate inbox previews across email clients.")