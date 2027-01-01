---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25ce97c3d52b24be9cff1fcd3fc8aa34187075d753dbfeb6272fe958b4c942f0
title: Create an Interactive Email Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_cp_create_an_interactive_email_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_cp_create_an_interactive_email_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f4e74c9cc9c18184ccd7f93d19b2ad36e977b788b8270bbb60984ec7225bda6
description: When you want to increase engagement on form submissions, such as surveys or profile updates, an interactive email can help. After you build an email using an interactive email form block in Content Builder, you can customize a landing page for the submission confirmation.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create an Interactive Email Page

When you want to increase engagement on form submissions, such as surveys or profile updates, an interactive email can help. After you build an email using an interactive email form block in Content Builder, you can customize a landing page for the submission confirmation.

You must publish a page to use it with an email. To refresh a page’s content, open the page for editing, review the content, and publish.

1. In Content Builder, [create an interactive email block.](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_interactive_email_form_block.htm&release=264.0.0&type=5 "The Interactive Email Form block in Marketing Cloud Engagement Content Builder allows marketers to receive subscriber information like profile data, product reviews, and sales leads directly from embedded forms in an email. Allowing subscribers to submit forms without leaving their inbox increases customer engagement and gives marketers more data.")
2. Open or create a CloudPages folder, and create an interactive email page.
3. Enter a name and an optional description.
4. If private domains are enabled, define the URL settings.
5. Click the **Email Form** block.
    
    Don’t delete or replace the original Email Form block.
    
    ![email form layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/mc_content_creation/images/mc_ceb_email_form_layout.png)
6. Choose what to display after the user submits the form.
    - To show a confirmation page that uses existing content, select **Block from Content Builder**, and then select the block.
    - To send people to a different URL after form submission, select **Redirect to a URL**.
7. Enter a page URL, and define which details to append to the URL, if any.
8. To design your page, add other tabs and blocks.
9. To save your work but not publish, click **Save**. Or, schedule or publish your page.