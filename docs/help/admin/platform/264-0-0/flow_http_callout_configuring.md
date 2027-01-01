---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45700aa8ac5502e091c7ef8e3b3f5ea289baeba3c3e0f00f3f8d1feb43aa73c2
title: Configuring an HTTP Callout Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_http_callout_configuring.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_http_callout_configuring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03eaeae068905c801ed9d2939e1799adea72c20b2497f0d6f0afec7410420dfa
description: Connect Flow Builder to an HTTP-based API without using code. To establish a connection between the API and Salesforce, you create an external credential and a named credential in Setup. Then, HTTP Callout guides you through describing the functionality of your API and the endpoint that you’re connecting to. Based on the information that you enter, Flow Builder generates an external service with a corresponding invocable action that you can use across Salesforce.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Configuring an HTTP Callout Action

Connect Flow Builder to an HTTP-based API without using code. To establish a connection between the API and Salesforce, you create an external credential and a named credential in Setup. Then, HTTP Callout guides you through describing the functionality of your API and the endpoint that you’re connecting to. Based on the information that you enter, Flow Builder generates an external service with a corresponding invocable action that you can use across Salesforce.

- **[Guidelines for Authenticating HTTP Callout Actions](https://help.salesforce.com/s/articleView?id=platform.flow_http_callout_guidelines_authenticating.htm&release=264.0.0&type=5)**  
    Before you configure an HTTP Callout action within Flow Builder, set up a named credential to authenticate requests to the external system. From Setup, follow these guidelines to create a permission set, auth provider, external credential, and named credential, in that order; then grant users access to the User Credentials object.
- **[Configure an HTTP Callout Action](https://help.salesforce.com/s/articleView?id=platform.flow_http_callout_configure.htm&release=264.0.0&type=5)**  
    HTTP Callout guides you through entering the details about the HTTP web-based service or REST API endpoint that you're connecting to. After you complete the configuration, you invoke the action in a flow. HTTP Callout assumes that you're familiar with the API that you want to call.
- **[Manage External Inventory with HTTP Callout Action Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_http_callout_example.htm&release=264.0.0&type=5)**  
    This example reviews your store's inventory levels and make an HTTP callout to your supplier's API to place orders when inventory is low.