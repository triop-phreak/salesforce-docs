---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 55b4b4e869bfc41ecd3d7ebeb8f9a621f9fbc08e4fe20cc9a918267aff351580
title: Testing APIs Using an API Instance
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-experience-hub/testing-apis-using-an-api-instance.md
canonical_url: https://docs.mulesoft.com/api-experience-hub/testing-apis-using-an-api-instance
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0b52ea79e83539bc5a36d365efe7a4825874282a355af9fee4b2a5b3dcefaecf
description: MuleSoft Documentation Site
products:
  - API Experience Hub
latest: true
---
---
product: API Experience Hub
---

# Testing APIs Using an API Instance

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The API Console enables you to test an API using an API instance as a server. API instances let you
interact with a server by sending requests and getting responses with actual data.

## Before You Begin

You must have an API specification with at least one endpoint and one method in it.

## Test an API Using an Instance

1.  On the **Home** or the **APIs** page, select a REST API.

2.  Select the **API specification** tab.

3.  In the **Specification** pane, click a method like `get`.

4.  In the **Try it** pane, select an instance URL from the **Select Server** options.

5.  Enter any query parameters you want to test.

6.  Click **Send** to send data to the API.

7.  Verify the returned responses from the API.
