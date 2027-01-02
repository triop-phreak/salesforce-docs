---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b2873fd0db7d793156914fd3a4b9a5fedf9472e251cacaa0b8c6fac23d38d89
title: Tableau Webhooks
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/developer/webhooks/index.md
canonical_url: https://help.tableau.com/current/developer/webhooks/en-us/index.html
source_site: help.tableau.com
content_type: documentation
content_hash: b674f54ede376e266280afd81ad510dc7b8ef5d5d7d1e2b4aaf67ec09c5edad2
description: Documentation for the Tableau Webhooks Docs
---
# Tableau Webhooks

  

Webhooks are a common method whereby one computer system can notify another that an event has occurred using standard web technologies such as HTTP and JSON.

With Tableau Webhooks, you have the ability to automatically trigger these workflows. When events happen in Tableau, a notification can be sent wherever you want, triggering a workflow. Here are some examples of what you can do with Webhooks:

- When an extract refresh fails, file a ticket in ServiceNow automatically.
- When a workbook is updated, notify your team via their Slack channel.
- When a data source is published, email a data steward asking them to review and certify it.
- When a workbook refresh completes successfully, generate a PDF and post it to SharePoint.

System and Site Admins have the ability to create and manage Webhooks within a Site using the Webhooks REST API. You can write your own code to do this or use Postman API Client tool with our pre-built [Webhooks REST API collection](https://github.com/tableau/webhooks-docs).

## Next Step

[Get started](https://help.tableau.com/current/developer/webhooks/en-us/docs/webhooks-get-started.html)