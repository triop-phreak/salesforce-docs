---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e73f94c7dc2a151dc88660cb24f1bda9be5b544cf2ca33ef6be230ab1df4bed0
title: Considerations and Limitations for Quick Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/quick_pages_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.quick_pages_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23bf24b430992383531f898dcd08725339fe75b474b5a0adb5b7827e8efeba8a
description: Keep these considerations and limitations in mind.
products:
  - Salesforce Platform
release: "264"
---
# Considerations and Limitations for Quick Pages

Keep these considerations and limitations in mind.

- There is a two-minute time-out limit on prompts that take too long. If you encounter an error, split the prompt into smaller chunks.
- Quick Pages has a limit of 32,000 characters per individual prompt.
- Quick Pages are read only. You can’t create, update, or delete a record from a Quick Page. To update the information on the page, update the data in the relevant object or field in your org, then refresh the Quick Page.
- You can change the auto-generated name of a Quick Page before you save the page. After you save the page, you can’t change its name.
- An admin can see, share, or delete a Quick Page created by another user, but can’t edit the page.
- Quick Pages supports only GraphQL queries.
- A Quick Page can’t:
    - Connect to Data 360
    - Access assets from Salesforce CMS or Salesforce Files
    - Use APIs to query data that’s external to Salesforce
    - Move between orgs via data export
    - Be included in a package