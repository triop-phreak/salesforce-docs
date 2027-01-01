---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41e8de089590c5a7eb191cb254eef1b8aa1de24807d198f3b2d1d8ce6be24bda
title: Add External Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ceb_external_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_external_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 461b395f22e2865b2bcad2e25107c9c5da62716dd973e1ce2bdc27db82d6ade7
description: Add external content blocks to an email in Content Builder
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Add External Content

Add external content blocks to an email in Content Builder

Before and after you build out your content, see Create Content Blocks for more details.

1. Drag the External Content block to a content area.
2. Enter the complete URL, including http://, of the external content to embed into a message.
3. Select when to retrieve the content:
    
    - **Immediately** - immediately retrieves the URL content. Use this feature to get the content as it appears at the URL right now. If you select this option, you can’t include personalization in the URL. You can edit and preview the content in the Layout and Plain Text preview of an Email.
    - **Send Time** - retrieves the URL content at the time the system processes the email for sending. Use this feature to get the latest content at the URL at the time the email is sent. If you choose this option and select a failure protocol, you can include personalization in the URL . When used in an Email, you can’t edit the content but you can preview the content for a test subscriber.
4. If you select Send Time, choose a retrieval option:
    
    - **Email Level** - retrieves the URL external content only once, and every recipient receives the same content. Example: A newspaper sends a daily email with the latest news headlines. When the email is sent, the external content block pulls headlines from a web service the newspaper created to serve the headlines and links to full stories. Since the headlines are the same for everyone, this retrieval is only called once for the entire send.
    - **Subscriber Level** - retrieves the URL external content for or each individual recipient, and each recipient receives unique content. Example: an airline newsletter contains the recipients’ award miles balance. Since each recipient's balance is different, the external content block calls a web service once for each recipient to get their miles balance.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_warning.png)
    
    Warning Since this retrieval can result in millions of external calls in a large send, we recommend Email Level.