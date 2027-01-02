---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2a897c661047f7ec423b29da1ae7abb41e62e2858502af6ea4817e11a8065f5
title: Sandbox Limitations for Salesforce Spiff Webhook API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/spiff/guides/webhook-api-sandbox.md
canonical_url: https://developer.salesforce.com/docs/sales/spiff/guide/webhook-api-sandbox.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d66b616d528412a066dc1195d2a22976f1a3031ce03c1c8f34e4b00235a819d2
products:
  - Salesforce Spiff
---
# Sandbox Limitations for Salesforce Spiff Webhook API

Create webhook connectors in production before you create a sandbox. Spiff doesn't include connectors in change sets, so a webhook that you add only in a sandbox can't be deployed to production.

For setup steps, see [Get Started with Salesforce Spiff Webhook API](https://developer.salesforce.com/docs/sales/spiff/guide/webhook-api-get-started.md) and [Set Up a Third-Party Connector in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_connector_third_party_setup.htm&type=5) in _Salesforce Help_.

## Set Up Connectors Before You Create a Sandbox

Webhook connectors, including their secrets, exist on the connector record. Connector records aren't change set manageable. Mappings and connector fields are change set manageable only when the connector already exists in both production and the sandbox.

Complete all webhook connector setup in production (the parent company) before you create a sandbox. The sandbox then includes those connectors, and you can deploy mappings, connector fields, and related records to production.

**important:** If you add a webhook connector only in a sandbox, you can't deploy that connector to production. You also can't deploy records that depend on it, including mappings, connector fields, relations, field assignments, custom reports, and custom report columns.

## What You Can Deploy from a Sandbox

| Record            | Deploy from sandbox to production                                   |
| ----------------- | ------------------------------------------------------------------- |
| Webhook connector | No. Create the connector in production before you create a sandbox. |
| Mapping           | Yes, if the webhook connector already exists in production.         |
| Connector field   | Yes, if the webhook connector already exists in production.         |

## If You Already Added a Connector in a Sandbox

To use the connector in production and deploy its dependent records:

1. Create the webhook connector in production.
2. Create a new sandbox after the connector exists in production.

The connector must exist in production before you create the sandbox. Creating the connector in production later doesn't make a sandbox-only connector or its dependents change set manageable.

**See Also**

- _Salesforce Help_: [Set Up a Third-Party Connector in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_connector_third_party_setup.htm&type=5)
- _Trailhead_: [Deliver Smarter Incentives with Salesforce Spiff](https://trailhead.salesforce.com/content/learn/trails/deliver-smarter-incentives-with-salesforce-spiff)
