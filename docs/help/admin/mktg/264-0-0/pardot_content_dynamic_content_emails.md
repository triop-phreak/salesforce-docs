---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bb6439658a40897b6ea0fde27e93300391323ac78e1a80dba5d6a5becf2f612
title: Use Dynamic Content in an Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_content_dynamic_content_emails.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_content_dynamic_content_emails.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73a124fa7f980cb8885495281dc5f71dc275dc9692b344dc5a16693d827b75f7
description: To add variations of content for different people in a classic email, add dynamic content with merge fields.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Use Dynamic Content in an Email

To add variations of content for different people in a classic email, add dynamic content with merge fields.

1. Open a classic email, and then click where you want to add dynamic content.
2. In the editor, click ![lightning bolt icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_dynamic_content_icon.png).
3. From the first dropdown, select the dynamic content to include.
    
    If you’re working with a plain text email, edit the source code and remove the dynamic content’s HTML tags.
4. Use the preview dropdown to preview different variations.
5. To insert the content merge field, click **OK**.

When a recipient opens the email, the dynamic content variation appears.

Verify the dynamic content by creating a test prospect that matches the criteria for each variation. Then add the prospects to a test list.