---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db19ae47b77c79ba6c7c01036f79d40bc3937e8d98728b124a57cd8e56bab645
title: How Salesforce Connects to Candid APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_how_salesforce_connects_to_candid_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_how_salesforce_connects_to_candid_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95115abe3fe22b956eca4740f972453af611b7d3088de2dd5d9119c1c9ff1c4a
description: The Candid integration uses Salesforce components to authenticate and make callouts to the Candid API securely.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# How Salesforce Connects to Candid APIs

The Candid integration uses Salesforce components to authenticate and make callouts to the Candid API securely.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

Custom Header

An HTTP request header element that contains a key-value pair that provides supplementary data to assist the server in processing the request.

External Credential

An external credential defines how Salesforce authenticates to an external system. For Candid APIs, you configure the external credential with a custom authentication protocol and store your Candid subscription keys as named principals. The external credential also holds the `Subscription-Key` custom header, which Candid requires on every request.

Named Credential

A named credential specifies the base URL for a callout endpoint and links to the external credential for authentication. At run time, Salesforce combines the named credential’s base URL with the path provided by the external service to form the complete endpoint URL.

External Service

An external service imports an OpenAPI specification and generates Apex classes and Flow actions that your automations can call. You don’t write any callout code. Salesforce generates the callout code from the specification.

Permission Set

A collection of settings and permissions that give users access to various tools and functions.

Principal

A principal contains parameters to authenticate with an API and links the external credential to permission sets and profiles.

Here's an overview of the steps to get Candid data into your Grantmaking org.

1. [Get a Candid API subscription key](https://help.salesforce.com/s/articleView?id=ind.grmk_get_candid_api_subscription_key.htm&release=264.0.0&type=5 "Before you can integrate the Candid Charity Check API with your Salesforce org, you need a Candid API subscription key.").
2. [Create an external credential](https://help.salesforce.com/s/articleView?id=ind.grmk_configure_external_credential_candid.htm&release=264.0.0&type=5 "Create an external credential that tells Salesforce how to authenticate to Candid APIs. The external credential stores your subscription keys as principals and adds the required subscription key request header.") that instructs Salesforce on how to authenticate to Candid APIs.
3. [Create a permission set](https://help.salesforce.com/s/articleView?id=ind.grmk_create_permission_set_candid_api.htm&release=264.0.0&type=5 "Create a permission set that grants users access to the Candid Charity Check external credential, and then assign it to the users who call the API.") to grant users access to Candid APIs.
4. [Create a named credential](https://help.salesforce.com/s/articleView?id=ind.grmk_create_named_credential_candid_charity_check.htm&release=264.0.0&type=5 "Create a named credential that specifies the Candid API base URL and links to the external credential that you created.") for the Candid Charity Check API endpoint.
5. [Create an external service](https://help.salesforce.com/s/articleView?id=ind.grmk_register_candid_charity_check_external_service.htm&release=264.0.0&type=5 "Register an external service by using the Candid OpenAPI specification. Salesforce generates the Apex classes and Flow actions that you use to call the API.") for the Candid Charity Check API endpoint by using the associated Candid OpenAPI specification for the endpoint.
6. [Create a flow](https://help.salesforce.com/s/articleView?id=ind.grmk_call_candid_charity_check_from_flow.htm&release=264.0.0&type=5 "Build a screen flow that prompts a user for an Employer Identification Number (EIN), calls the Candid Charity Check API, and shows the result. This sample flow demonstrates how to pass an EIN to the API, handle both successful and error responses, and show tax status data to the user.") that calls the Candid Charity Check external service.
7. [Access the external service in Apex](https://help.salesforce.com/s/articleView?id=ind.grmk_access_external_service_in_apex.htm&release=264.0.0&type=5 "Design and test the automation that sends information from Salesforce to Candid.").

#### See Also

- [External Services](https://help.salesforce.com/s/articleView?id=platform.external_services.htm&language=en_US)
- [Access Business Processes with External Services](https://trailhead.salesforce.com/content/learn/trails/access-business-processes-with-external-services)
- [Candid Developer Portal](https://developer.candid.org/reference/welcome)