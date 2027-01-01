---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38dd74e9f3982c62c63fc46c019494f03b5108ee72ad0ccc9c54474ed2db1752
title: Integrations Tab of the Automation App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_ala_connections.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_ala_connections.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4dc047e4df44b2f1ddbf4951651346e386e28f665d4b420b545294e58e401613
description: The Integrations tab includes a list of all the connections for your org.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Integrations Tab of the Automation App

The Integrations tab includes a list of all the connections for your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the MuleSoft for Flow: Integration add-on. Exceptions are segment-triggered flows, activation-triggered flows, and broadcast flows, which don't require the MuleSoft for Flow: Integration add-on. <strong>Professional</strong> Edition requires the API access add-on. To purchase an add-on, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">MuleSoft for Flow: Integration features used with Agentforce require the Foundations or Agentforce 1 edition. To purchase these editions, contact your Salesforce account executive.</td></tr></tbody></table>

A _connection_ is a configuration that uses a connector and associated user or system credentials to connect to an external system. Use connections at different steps in your flow to connect to systems, check for triggers, and return or manipulate data.

A connection enables you to connect to external systems. Connections configure access and fetch API or object metadata, such as input and output fields, from the connected external system. You can use and reference these fields in flows for your connection and automation needs. You can use the same connection multiple times in the same flow or in different flows that you create.

Creating a connection automatically generates the required [named credentials and external credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_basics.htm&type=5&language=en_US) behind the scenes saving you from creating them in Setup.

Flow Builder uses various authentication types to create connections. The fields required to authenticate a connection are standard, but they can vary by external system. Some authentication types are:

ApiKey

ApiKey authentication connects to apps without explicitly defining a user. Add this key to all requests, and the cloud app identifies the origin of the request and completes the authorization.

Basic

Basic authentication enables the user to provide a username and password when logging in to an external system.

Bearer

Bearer authentication sends a header named Authorization with a value of Bearer and a token with every request.

OAuth2BrowserFlow

OAuth2BrowserFlow authentication includes features that extend OAuth 2.0 protocol functionality and security.

OAuth2ClientCredentials

OAuth2ClientCredentials authentication obtains an access token from a user-defined path.

Token-Based Authentication

Token-based authentication generates an encrypted access token to an external system. Connect Flow Builder to the external system with your unique, external system-generated Token ID and Token Secret fields.

Named Credential Authentication

[Named credential authentication](https://help.salesforce.com/s/articleView?id=xcloud.nc_named_creds_and_ext_creds.htm&type=5&language=en_US) uses a pre-existing named credential with external credentials from Setup to connect to external systems.

For more information about the fields required to connect to a specific external system, see the associated [MuleSoft for Flow: Integration Connectors Reference](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_connectors.htm&release=264.0.0&type=5 "Use MuleSoft for Flow: Integration connectors in your flows for no-code connectivity to external systems. Each external system that connects to Flow Builder behaves in different ways depending on how the external system stores the information that you want to retrieve and manipulate. Review each connector's reference page to understand which triggers and actions are available.") page.

For an overview of how to set up MuleSoft for Flow: Integration and to create automated connections between systems, refer to [Get Started with MuleSoft for Flow: Integration](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_mfi.htm&release=264.0.0&type=5 "Use MuleSoft for Flow: Integration to create automated connections between systems, so you can keep data up-to-date, reduce manual work, and respond faster to business events.").

- **[Accelerate Integrations with Templates and AI Pre-Built Flows](https://help.salesforce.com/s/articleView?id=platform.automate_ala_use_mulesoft_for_flow_integration_templates.htm&release=264.0.0&type=5)**  
    Use a MuleSoft for Flow: Integration template to configure connectors or use AI pre-built flows to build your flow logic. These tools eliminate starting from scratch, so you can accelerate integration and customize automation for your business.
- **[Integrations Limitations & Considerations](https://help.salesforce.com/s/articleView?id=platform.automate_flow_considerations_ala_connections.htm&release=264.0.0&type=5)**  
    When establishing connections to external systems, keep these limitations and considerations in mind.

#### See Also

- [MuleSoft for Flow: Integration Connectors](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_connectors.htm&release=264.0.0&type=5 "Use MuleSoft for Flow: Integration connectors in your flows for no-code connectivity to external systems. Each external system that connects to Flow Builder behaves in different ways depending on how the external system stores the information that you want to retrieve and manipulate. Review each connector's reference page to understand which triggers and actions are available.")
- [Enable User Permissions in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_app_perms.htm&language=en_US)