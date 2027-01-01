---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5e2eedaae6b89878da8cc68bc2bfd1e9e2b2d2b2a39a10f78ccbc23e4565a12
title: Website Integration—A Tag Team Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_setup_website_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_website_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a9d84d54f1cc95bd7067260a4efb82e09d8658cae60ec253e95f8240d88035c
description: Use Salesforce features and tools and streamline working with your web developer to integrate your website.
products:
  - Nonprofit
release: "264"
---
# Website Integration—A Tag Team Event

Use Salesforce features and tools and streamline working with your web developer to integrate your website.

A lot of folks find website integration intimidating because it touches Visualforce, Apex, and other parts of Salesforce that involve code. While it's more involved than the installation and configuration you've done so far, you don't have to do it alone.

Website integration is a tag team event in which you and your web developer work together, in sequence. You lay the groundwork on the Salesforce side of things by using a Salesforce feature called Sites to create web pages that display the V4S data that you want to make public. The V4S Sites pages contain the content.

How then does the web developer embed the V4S pages into your public website? The answer, friends, is IFRAMEs. They're HTML tags, with each tag representing a page of Volunteers for Salesforce content. You give the IFRAME tags to your developer, who inserts them into the HTML of your organization's webpages—essentially creating a page within a page.

Here's how you and your web developer work together to make the pages go live on your website.

![A diagram showing what parts of the website setup an admin is responsible for, and which parts a developer helps with](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/website_responsibilities.png)