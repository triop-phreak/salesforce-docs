---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fe43d2907f360fb7def91f6d7c229b65804e31d614f269037016dd54d9ea5d5
title: RemoteCalls.remoteApiCallAsync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_framework_api_remotecall.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_remotecall.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bffb4df3c051c78eb1b8b99adc80844d270eba284971e2b958bea5fcf4295f25
description: Initiates remote calls to Salesforce and consumes the response from it. You can configure or customize business logic contracts in Visual Studio Code based Modeler to invoke remoteApiCallAsync with request payload. These APIs are governed by Apex REST API limits and support only JSON format response.
products:
  - Consumer Goods
release: "264"
---
# RemoteCalls.remoteApiCallAsync

Initiates remote calls to Salesforce and consumes the response from it. You can configure or customize business logic contracts in Visual Studio Code based Modeler to invoke `remoteApiCallAsync` with request payload. These APIs are governed by Apex REST API limits and support only JSON format response.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

## Parameters

This method takes a single object as a parameter and consists of these three parameters.

- path - Specify a relative URL path as a string that starts with ‘/’. Required.
- method - Specify a HTTP method. Optional. When a method isn’t specified, the request is considered ‌a GET type of REST request.
- data - JSON string to be passed as request to remote call.

## Returns

`result (promise)`: The method returns a promise that’s fulfilled with data from the remote API. If the remote endpoint returns an error, it'll be included in the response from the promise. If there's an error that prevents the remote API from being invoked, the promise will be fulfilled with a JSON response that contains two attributes: success and message. The success attribute is set to false.

In the business logic contract of your customization project, add this code to call the `remotecallAPI`: `RemoteCalls.remoteCallApiAsync(<data>)`

## Sample Code

The definition must contain all mandatory parameters for GET and POST. Here are a few `remoteApiCallAsync` sample definitions.

Sample GET requests:

- `RemoteCalls.remoteCallApiAsync({path:'/remoteapi'})`
- `RemoteCalls.remoteCallApiAsync({ path:'/remoteapi', method: "GET" })`

Sample POST request:

`RemoteCalls.remoteCallApiAsync({ path:'/remoteapi', method: "POST", data: {} })`