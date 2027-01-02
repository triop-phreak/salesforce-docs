---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4f217d69a3a9ccdbca987ecc14ce2445c1daea33a2f0291b3539a53767384b5
title: Understanding the Cross-Org Adapter Org Configuration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/sf-connect-dev-guide/guides/sf-connect-dev-guide/sf-connect-xorg-org-config.md
canonical_url: https://developer.salesforce.com/docs/platform/sf-connect-dev-guide/guide/sf-connect-xorg-org-config.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89a670c1f77a028d2719a19a80bad0c6ae3970322916136b1fc8a9d18efda6de
products:
  - Salesforce Platform
---

# Understanding the Cross-Org Adapter Org Configuration

The high-level setup is split between two orgs. We recommend following this complete example end to end. You can then adapt the same patterns for your target use case.

- **Publisher org (Acme Order Management)**: the org that contains the data you want to access; stores Order\_\_c custom records.
- **Subscriber org (Acme Service Cloud)**: the org you're working in. After you set up the adapter, publisher Order\_\_c records appear in the subscriber org as the Order\_\_x external object. An indirect lookup on Customer Email links each order to its Account, so service agents can see a customer's orders in real time on the Account record.

## Setup Tasks in the Publisher Org

1. Obtain a Salesforce org.
2. Create the Order custom object and sample data.
3. Create an external client app.
4. Configure OAuth scopes and flow settings.
5. Note the consumer key and consumer secret.

## Setup Tasks in the Subscriber Org

1. Obtain a Salesforce org with a Salesforce Connect license.
2. For browser flow auth only: Create an external auth identity provider (XIDP).
3. Create an external credential.
4. Create a named credential.
5. Create an external data source.
6. Validate and sync external objects.
7. Surface order data on the Account page layout.

## Prerequisites

- A Salesforce Connect license on the subscriber org. This license is an add-on with limits on the number of external data sources and objects in the org. See [General Limits for Salesforce Connect](https://help.salesforce.com/s/articleView?id=platform.platform_connect_general_limits.htm&type=5). Contact your Salesforce account executive to verify whether you have a Salesforce Connect license.
- Admin access on both the subscriber and publisher orgs.
- API access enabled on the publisher org.
