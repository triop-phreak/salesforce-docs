---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4813d9bddeee95134dff5ecabda61c261254a3689b45d5501a1ecd6437118c49
title: Set Up Order Management with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_steelthread_initial_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_steelthread_initial_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 251e98c1772b6fe7ec0a5da1c4a0dfae5885a39e52f8cb2c229e858d496c485f
description: Streamline Order Management setup through a guided conversation with an AI client. The agent turns on Order Management, configures sharing and the Order Summary page, and can connect a B2C Commerce storefront.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Set Up Order Management with AI Tools

Streamline Order Management setup through a guided conversation with an AI client. The agent turns on Order Management, configures sharing and the Order Summary page, and can connect a B2C Commerce storefront.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Standing up Order Management by hand means working through dozens of Setup pages. You turn on Order Management, configure sharing, and connect a storefront. With headless Order Management, an admin can do that work in a conversation. The agent handles the sequence and gathers only what it needs. The admin confirms each phase and keeps a record of every action. Prefer a sandbox for a first run.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Because an AI client uses large language models, which are probabilistic, results can vary from one run to the next. If you get an unexpected result, describe to the agent what happened so that it can help you diagnose and adjust. You don't need a specific model.

## Scenario

Cloud Kicks is going live with Order Management in a new region. Sam, a Salesforce admin, must stand up Order Management in a fresh org before the go-live date. Setup requires turning on Order Management and configuring sharing for order-related objects. Then a storefront connection needs to be created and verified. Those hours of navigation leave plenty of room for a missed step. Instead, Sam asks the AI client to set up Order Management. The agent confirms that the org is a sandbox and works through setup in phases, confirming each phase before it moves on. It turns on Order Management, updates access for order-related objects, and connects the B2C Commerce storefront. Sam reviews each phase and allows the tenant linkage in Business Manager. Order Management is ready when the Order Integration status is Provisioned, with a record of everything that the agent did.

## Requirements

Complete the shared setup in [AI Agent Use Cases for Order Management](https://help.salesforce.com/s/articleView?id=commerce.om_steelthread_overview.htm&release=264.0.0&type=5 "Use an AI agent to set up Order Management and complete common Order Management tasks conversationally, such as finding and canceling order items.").

This use case also needs:

- A Salesforce Order Management license provisioned on the target org.
- The System Administrator profile (or the equivalent) for the connected user.
- If you're connecting a storefront, the B2C Commerce connection name and instance name.

## Agentic Tips

- Describe your goal in your own words. For example:
    - "Set up Order Management in my org."
    - "Set up Order Management and connect my B2C Commerce storefront."
- Tell the agent whether the org is a sandbox or production. If you're connecting a storefront, include the B2C Commerce connection name and instance name.
- Have the agent detect the org and confirm the environment before it acts. It then works through setup phase by phase.
- Approve each phase. Confirm the phase before the agent proceeds.
- Avoid pasting credentials into a prompt. The agent acts as your authenticated user through the connected org.

## Set Up Order Management

Set up Order Management in phases through a conversation with an AI client.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. Confirm that your AI client is connected to the target org as an authenticated user with System Administrator access.
2. Ask the agent to set up Order Management.
    
    The agent detects the org and confirms whether it's a production or sandbox environment. The agent works through setup in phases.
    
    - Turns on the base Order Management preference.
    - Enables the High Scale Order Ingestion preference.
    - Configures sharing settings for the Order Summary, Location, and Location Group objects, and updates the System Administrator profile so that you can access order-related objects.
    - Creates the Order Summary page.
3. To connect a B2C Commerce storefront, give the agent the B2C Commerce connection name and instance name.
    
    The agent connects the storefront.
    
    - Enables the B2C Order Ingestion preference.
    - Creates a connection record.
    - Generates the order delivery methods and products that map to the B2C Commerce instance.
4. On the **B2C Commerce Connections** page in Setup, click **Needs Verification** for the Order Integration connection.
    
    The agent provides a link to this page. **Needs Verification** opens B2C Commerce Business Manager.
5. In the **Allow Tenant Linkage?** window, click **Allow**.
    
    The Order Integration status changes to **Provisioned**.

The agent reports the result of setup, including a record of every action it took. If you connected a storefront, the connection is not complete until the Order Integration status is **Provisioned**.