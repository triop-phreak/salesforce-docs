---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8dacbfe1c856c11ae48fde12bda06cca7e4dbece5a940913ef38d5c7077a6897
title: Example Use Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/external_services_intro_example_use_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.external_services_intro_example_use_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f1bfc50bffac8e7badf4d9c386f676724266f639d8081d366e96c05f898b8c2
description: The examples in this section demonstrate typical External Services workflows.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Example Use Cases

The examples in this section demonstrate typical External Services workflows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Connect to a credit service.

To illustrate how External Services work, let’s say you want to connect Salesforce to an external credit service. The credit service determines if credit can be extended to a Salesforce account. You also want to know the payment terms.

First, you create a Named Credential by supplying a URL and authentication settings for the credit service. Salesforce uses these items to make callouts to the external service. With External Services, you then select whether you get your API spec from Mulesoft Anypoint Platform, or from an API spec provided elsewhere. To register an API spec:

- Enter a URL (or endpoint) to the location of the hosted OpenAPI specification (”API spec”) for the external service, or provide (paste in) the complete schema from the API spec. For Mulesoft, provide your credentials and select the API spec.
- Select the operations from the schema you want to make available in Salesforce as invocable actions, and complete the registration.

External Services walks you through it so that you don’t directly touch the API. You can also skip writing Apex code to make the callout.

After you’ve registered your new external service, use a Salesforce point-and-click automation tool, such as Flow Builder or Einstein Bots. Create a flow using the External Service type for flow actions automatically generated from your External Services registration. When the flow runs, the output contains the credit decision and, if applicable, payment terms.

## Automatically add a new org user to external applications.

Another use case involves saving time when you add new users to an org. For instance, you want new users to automatically become collaborators for all external org-related applications. Create a flow using inputs such as user ID, which you can define in your API spec’s schema. Then you add triggers in your flow. When a user is created, the triggers engage and add the new user as a collaborator to your other applications.

## Send alerts to an external application with Apex.

If your business logic requires more tailored processing needs, you can easily extend the reach of your Apex logic to external integrations conforming to OpenAPI specifications. You can extend Apex with synchronous or asynchronous calls to a registered external service. In one use case, a detailed alert is sent to a third-party application if an urgent case is opened.