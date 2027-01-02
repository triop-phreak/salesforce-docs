---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8dd52ec1cec0478d68fb36fe71e78078db2a64cecc46923bba7d2eba0ff614dd
title: Using the API Console
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-experience-hub/using-the-api-console.md
canonical_url: https://docs.mulesoft.com/api-experience-hub/using-the-api-console
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a9a45436dd1025804fd24ace321e3e6f7704f5ebd27af2965258378ed3c06a51
description: MuleSoft Documentation Site
products:
  - API Experience Hub
latest: true
---
---
product: API Experience Hub
---

# Using the API Console

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The API Console is an interactive component that shows information about REST APIs and their
methods, and enables you to test the methods by sending requests. The API Console is located in the
Service Details page. Endpoints are displayed in alphabetical order.

The API Console displays the API specifications and documentation information that are critical to
the onboarding process and adoption. Developers want to know how to use and integrate APIs.

The Specification pane displays the navigation of the HTTP functions in the REST specification for a
REST API. You can understand the format and structure of an output by reviewing the resources and
methods.

The Documentation pane displays interactive documentation about an API. API documentation includes
detailed descriptions of each API version. This documentation is updated with the API release cycle,
usually with close involvement from the development team. You can also review the request
information and responses.

The Try it pane enables you to test REST APIs using the mocking service or an API instance URL. The
mocking service lets you test endpoints defined in the API specification without an actual server to
handle the requests and responses. The mocking service enables you to add simulated data to an API
function and test the API with that data. All the responses are example data. Using an API instance
enables you to interact with a server and get real data for real requests and responses.

## Review API Specifications and Documentation

To discover information about an API:

1.  On the **Home** or the **Services** page, select an API.

2.  Select the **API specification** tab.

3.  In the **Specification** pane, click a function.

4.  In the **Documentation** pane, review the summary of the function.

5.  Select the **Requests** tab to view the information for the code example, parameters, security,
    headers, examples, and body.

6.  Select the **Responses** tab to view the response type, example, headers, and body.

## Test APIs

You can test an API specification using the mocking service when you want simulated data. You can
also test an API specification with real data using an instance of the API. If an instance has
authorization headers, the request fails when the authorization headers aren’t entered.

For more information about testing APIs, see the following topics:

- [Simulating API Calls Using the Mocking Service](https://docs.mulesoft.com/api-experience-hub/simulating-api-calls-using-the-mocking-service)

- [Testing APIs Using an API Instance](https://docs.mulesoft.com/api-experience-hub/testing-apis-using-an-api-instance)
