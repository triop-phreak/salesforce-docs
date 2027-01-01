---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2570ce14ba08f343ed6cbae0c530c2cb8e59d4850e97d4fda263d18d2d1776ad
title: Set Up Salesforce in AWS Quick (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/awsquick_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.awsquick_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c57d54538cf33fb68dfef3dd19d5128af415ab53497a4b7332c23a4a3be71bb
description: Set up Salesforce in AWS Quick (Beta) so your users can work with Salesforce data and skills from inside AWS Quick.
products:
  - Platform
release: "264"
---
# Set Up Salesforce in AWS Quick (Beta)

Set up Salesforce in AWS Quick (Beta) so your users can work with Salesforce data and skills from inside AWS Quick.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires an AWS Quick Enterprise subscription</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in AWS Quick is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## How Setup Works

Setup involves two roles in two products. The Salesforce admin works first, in Salesforce. The AWS Quick admin, who needs the Author role or higher, works second, in AWS Quick.

- The Salesforce admin turns on Salesforce in AWS Quick and finishes setting up the external client app, and then sends the My Domain URL, the consumer key, and the consumer secret to the AWS Quick admin. Share the secret securely.
- The AWS Quick admin uses these values to connect AWS Quick to Salesforce.

After setup, users can [log in to Salesforce from AWS Quick](https://help.salesforce.com/s/articleView?id=platform.awsquick_log_in.htm&release=264.0.0&type=5 "Connect AWS Quick to your Salesforce account so you can work with your Salesforce data in AWS Quick.").

1. **[Security and Data Handling for Salesforce in AWS Quick (Beta)](https://help.salesforce.com/s/articleView?id=platform.awsquick_security.htm&release=264.0.0&type=5)**  
    Salesforce in AWS Quick (Beta) uses the same permission model as the rest of Salesforce. AWS Quick sees only the data that your users can access, and your company's agreement with AWS governs how the data is handled after it leaves Salesforce. Keep these security and data handling considerations in mind when you set up Salesforce in AWS Quick (Beta).
2. **[Turn On Salesforce in AWS Quick (Beta)](https://help.salesforce.com/s/articleView?id=platform.awsquick_turn_on.htm&release=264.0.0&type=5)**  
    Use Salesforce Go to turn on Salesforce in AWS Quick (Beta). We activate the Headless 360 MCP server, and create the permission set and external client app that AWS Quick uses. You'll need to assign the permission set to your users and finish setting up the external client app.
3. **[Finish Setting Up the External Client App for AWS Quick (Beta)](https://help.salesforce.com/s/articleView?id=platform.awsquick_finish_eca.htm&release=264.0.0&type=5)**  
    Salesforce Go creates the AWS Quick Integration external client app, but you add your AWS Quick callback URL and turn on the client credentials flow. Then, give the consumer key and secret to the person who creates the connector in AWS Quick.
4. **[Connect AWS Quick to Salesforce (Beta)](https://help.salesforce.com/s/articleView?id=platform.awsquick_connect.htm&release=264.0.0&type=5)**  
    In AWS Quick, create the Salesforce connector with your org's external client app. Then choose how AWS Quick handles Salesforce write actions, and roll out the connector to your users.
5. **[Test Salesforce in AWS Quick in a Sandbox (Beta)](https://help.salesforce.com/s/articleView?id=platform.awsquick_sandbox.htm&release=264.0.0&type=5)**  
    Try Salesforce in AWS Quick with sandbox data before you roll it out. Salesforce Go isn't available in sandboxes, so you connect AWS Quick to your sandbox yourself. Register AWS Quick as an agent in the Headless Toolkit App, and then connect AWS Quick to your sandbox's Salesforce MCP server.