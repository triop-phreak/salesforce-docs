---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01dc727f67ae04aaa2e6c174fc26109c426c0342bd46eb7f340aaac16c802cde
title: Move Marketing Cloud Personalization Data to Data 360 More Easily with Guided Transfer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_persnl_mcp_guided_transfer.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_persnl_mcp_guided_transfer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 100a6da6d555c7b0c9c3d2727080acac9e5a3b7b45c15ecff79469514997897e
description: You can now connect Marketing Cloud Personalization data to Salesforce Personalization and Data 360 with a guided transfer tool. The guided transfer tool creates the Data 360 web connector, data streams, and data model objects for a dataset, and then converts your sitemap and sends it to Data 360. Previously, you had to download data kits and upload them to Data 360 with the Salesforce CLI.
products:
  - Cross Cloud
release: "264"
---
# Move Marketing Cloud Personalization Data to Data 360 More Easily with Guided Transfer

You can now connect Marketing Cloud Personalization data to Salesforce Personalization and Data 360 with a guided transfer tool. The guided transfer tool creates the Data 360 web connector, data streams, and data model objects for a dataset, and then converts your sitemap and sends it to Data 360. Previously, you had to download data kits and upload them to Data 360 with the Salesforce CLI.

**Where:** This change applies to Marketing Cloud Personalization datasets that are connected to a Salesforce org with Data 360 provisioned.

**Why:** With the guided transfer, you can:

- Ensure multiple datasets remain separate by deploying each into its own Data 360 data space.
- Redeploy updates each time you change an object or attribute, without duplication or accidental deletion.
- Track each component's status in the deployment log, so that you can find and resolve issues quickly.

**How:** After you create an External Client App in your Salesforce org, access the Guided Transfer page from the Marketing Cloud Personalization Settings menu and follow the prompts. After the deployment finishes, go to the Sitemap Converter page to convert your sitemap and send it to Data 360. The Salesforce CLI tools are still available on the Legacy Export Tools page.

#### See Also

- [_Salesforce Help:_ Transferring Marketing Cloud Personalization Data Using the Guided Transfer Process](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer.htm&language=en_US)