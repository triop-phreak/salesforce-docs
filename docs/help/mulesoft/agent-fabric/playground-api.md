---
product: Agent Fabric
keywords: api playground, test api, api endpoints, api authentication, request snippet, api response, enhanced experience
---

# Test APIs in the API Playground

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use the API playground to explore an API’s endpoints, configure and send requests, and inspect
responses from the service detail page. Instead of copying paths into an external tool such as
Postman, you exercise the API in the enhanced experience and see the results next to its
documentation.

## Before You Begin

Before getting started, make sure you have:

- An Anypoint Platform account.

- One of these permissions:

  - Exchange: Exchange Viewer

  - Exchange: Exchange Contributor

  - Exchange: Exchange Administrator

  For more information, see [Agent Fabric Permissions](get-started#permissions).

## Open the API Playground

The API playground is available only for REST APIs that have at least one instance deployed. To find
a compatible API, filter the catalog by REST API or select a REST API you know.

1.  In **Portfolio**, open the **APIs** catalog and select the REST API you want to test.

2.  On the service detail page, select the **Playground** tab.

The playground shows the endpoint list on the left. Each endpoint has its own required parameters
and configuration.

## Select an Endpoint and Environment

1.  In the endpoint list, select the endpoint you want to test (for example, a **POST** endpoint
    that creates a new record).

2.  Select the version and instance to choose the environment you want to test against.

## Configure Authentication

Before sending a request, authenticate to the API. The available methods depend on what the API
owner enabled.

1.  In the authentication section, select an authentication method. If the API owner enabled only
    one method (for example, API key), use that method.

2.  Enter the required values, such as the API key.

## Configure the Request

After authenticating, configure the details of the request:

Body

Configure the request body in the format the endpoint expects, such as JSON, XML, form, or
multipart. Multipart supports file upload.

Parameters

Add and configure request parameters.

Headers

Add and configure request headers.

### Copy the Request Snippet

The playground generates a request snippet that reflects your current configuration. As you change
the authentication, body, parameters, or headers, the snippet updates to match.

1.  Select the format you want for the snippet.

2.  Copy the snippet to use it outside the playground.

## Send the Request and Review the Response

1.  After configuring the request, select **Send**.

2.  Review the response:

    - **Status code**, along with the response size and speed.

    - **Response body**.

    - **Response headers**, which you can copy.

## Review Request History

After you test several requests or endpoints within an API, the playground keeps a history of your
configurations. Open the history to review a previous request or return to an earlier configuration.

## See Also

- [Test Services with Playgrounds](playground-overview)

- [Explore MCP Server Tools in the MCP Playground](playground-mcp)

- [View Service Details in the Portfolio](services-view-details)

- [Create and Manage Instances of Services](instances-add)
