---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6026f1194cb229db029fd60bbe5d685ad04430e4953bc0ed5f0224f04af79c0f
title: Internationalized Web Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_internationalized_web_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_internationalized_web_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27fda55848980e9fc00f154e3eae93df684238fa91531ac7e264d5fce391c2ae
description: Content syndication in Email Studio can get content from web pages that use any of a broad range of character encoding, including double-byte characters.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Internationalized Web Pages

Content syndication in Email Studio can get content from web pages that use any of a broad range of character encoding, including double-byte characters.

For best results, use the same character encoding as the email that contains the content web sites from which you syndicate content.

If you selected the option to Retrieve content immediately, the email preview displays the content from the URL you specified. You can edit this content within the email.

If you selected to Retrieve content when email is sent, the email preview displays the command that gets the content from the URL you specified. For example, if you specified the URL https://www.example.com/cgi-bin/getmailad.pl, you see this content area in your email preview:

![Content Area](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/mc_email/images/content-area.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note

If you syndicate content from a microsite or landing page that contains AMPscript, that AMPscript does not execute and does not appear properly within the email.