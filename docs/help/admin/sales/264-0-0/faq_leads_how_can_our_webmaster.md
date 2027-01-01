---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74cd8d1183cbaa60101cae2bc8899e39fda6ff102ef38376d67fbf2e399b84f4
title: How can our webmaster test the Web-to-Lead page?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/faq_leads_how_can_our_webmaster.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.faq_leads_how_can_our_webmaster.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9148713157f9658cb0c9f760bf055fe3f865bdd36b8116372e2d0a54e99e7b5f
description: Add the following line to your Web-to-Lead page code if you want to see a debugging page when you submit the form. Don't forget to remove this line before releasing the Web-to-Lead page on your website.
products:
  - Sales Cloud
release: "264"
---
# How can our webmaster test the Web-to-Lead page?

Add the following line to your Web-to-Lead page code if you want to see a debugging page when you submit the form. Don't forget to remove this line before releasing the Web-to-Lead page on your website.

<input type="hidden" name="debug" value="1">