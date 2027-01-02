---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f9af33894efb0245151a24abf2f67c55da3c9e62e1231ba4b0c9123e5879c65c
title: Pagination
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/connector-builder/pagination.md
canonical_url: https://docs.mulesoft.com/connector-builder/pagination
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 01437ad596820e0b069c110788e0b6a5bbdb0dc969291bc0dee0bf473bab2542
description: MuleSoft Documentation Site
products:
  - Connector Builder
latest: true
---
---
product: Connector Builder
version: master
---

# Pagination

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Learn how to define pagination for your connector. Pagination is the process of dividing a large
dataset into smaller subsets, called pages, to make it easier to manage and display.

You can define pagination using either the UI or LinkWeave. Use the UI as your primary approach, as
it significantly reduces manual development effort. Reserve LinkWeave for advanced scenarios that
require custom logic. With Connector Builder, the goal is to focus on reviewing and validating the
generated process, rather than writing custom code.

## Define Pagination Using the UI

You can define pagination without AI assistance, with AI assistance (available when using Cursor),
or with MCP tools (available when using Cursor).

### Define Pagination Without AI Assistance

To define pagination for a single operation:

1.  Under **Operations Explorer**, select the operation.

2.  Select **Add pagination**.

3.  Click **Generate Anypoint Connector** or **Generate Flow Connector** (or **Regenerate Project**
    if you’ve already generated the connector). To enable the pagination feature, you must
    regenerate the connector where the paginated operations will be used. If you skip this step, the
    paginated operations will only exist in the underlying model and won’t be available in the
    connector itself.

To define pagination for multiple operations:

1.  Under **Project Settings**, select **Pagination**.

2.  Under **Configure Pagination for Multiple Operations**, select the operations to configure
    pagination for.

3.  Click **Generate Anypoint Connector** or **Generate Flow Connector** (or **Regenerate Project**
    if you’ve already generated the connector). To enable the pagination feature, you must
    regenerate the connector where the paginated operations will be used. If you skip this step, the
    paginated operations will only exist in the underlying model and won’t be available in the
    connector itself.

### Define Pagination With AI Assistance (Cursor)

1.  Ensure **Enable Ai Assisted Workflows** is enabled.

2.  Under **Operations Explorer**, select the operation.

3.  Click **Add pagination**, then click **Help me with this**. This copies a prepared prompt to
    your clipboard, which you can manually paste into the Cursor chat window.

4.  Open the Cursor chat window (if not already open) and paste the copied prompt. Ensure you’re in
    Agent mode. If the API documentation or API specification isn’t already included in the prompt,
    provide it now.

    The agent analyzes the provided resources, suggests a pagination strategy, and recommends
    parameters.

5.  Review the suggested pagination strategy and fill in the parameters as recommended.

6.  Click **Apply**. Connector Builder generates a paginated operation.

### Define Pagination with MCP Tools (Cursor)

1.  Open the Connector Builder extension in Cursor.

2.  Select **Settings** and ensure **Enable Mcp Tools** is enabled.

3.  Open the Cursor chat window (if not already open).

4.  Ask the agent to add pagination. For example, enter `Add pagination to this operation`. This
    calls the `uc_add_pagination` MCP tool, which adds pagination to the operation.

5.  Enter the required inputs when prompted.

6.  Confirm your inputs. Connector Builder generates paginated operations.

For more information, see
[MuleSoft DX MCP Server Tool Reference](https://docs.mulesoft.com/mulesoft-mcp-server/reference-mcp-tools).

## Define Pagination Using LinkWeave

You can define pagination for an operation by decorating it with a pagination strategy. The
decorated operation returns results of type `Page`.

Connector Builder supports these pagination strategies.

- [Page Number Pagination](#page-number-pagination)

- [Offset Pagination](#offset-pagination)

- [Marker Pagination](#marker-pagination)

- [Hypermedia Pagination](#hypermedia-pagination)

### Page Number Pagination

Page number pagination is a strategy for APIs that use a query parameter to specify the page number,
for example, `?page=2`.

Suppose your API endpoint is `http://www.mulesoft.com/users?page=X`.

Define the operation:

```none
var getUsers : Operation<{page: Number}, HttpResponse<{items: Array<{id: String, name: String, email: String}>}>, ResultFailure<HttpResponse, Error>, HttpConnection> = {
    name: "getUsers",
    displayName: "Get Users",
    executor: (parameter, connection) -> do {
        var response = connection({method: 'GET', path: "/users?page=" ++ parameter.page})
        ---
        if (response.status == 200)
          success(response as HttpResponse<{items: Array<{id: String, name: String, email: String}>}>)
        else
          failure(response)
    }
}
```

Decorate it for pagination:

```none
@OperationElement()
var getUsersPaginated = pageNumberPaginated(
  getUsers,
  (page) -> page.body.items default [],
  (param) -> param.page default 0,
  (param, pageNumber) -> (param update { case page at .page! -> pageNumber })
)
```

### Offset Pagination

Offset pagination is a strategy for APIs that use an offset parameter to indicate the starting point
of results, for example, `?offset=10&limit=20`.

Suppose your API endpoint is `http://www.mulesoft.com/users?offset=X&limit=Y`.

Define the operation:

```none
var getUsers : Operation<{from: Number, limit: Number}, HttpResponse<{items: Array<{id: String, name: String, email: String}>}>, ResultFailure<HttpResponse, Error>, HttpConnection> = {
    name: "getUsers",
    displayName: "Get Users",
    executor: (parameter, connection) -> do {
        var response = connection({method: 'GET', path: "/users?from=" ++ parameter.from ++ "&limit=" ++ parameter.limit})
        ---
        if (response.status == 200)
          success(response as HttpResponse<{items: Array<{id: String, name: String, email: String}>}>)
        else
          failure(response)
    }
}
```

Decorate it for pagination:

```none
@OperationElement()
var getUsersPaginated = offsetPaginated(
  getUsers,
  (page) -> page.body.items default [],
  (param) -> param.from default 0,
  (param, offset) -> (param update { case from at .from! -> offset })
)
```

### Marker Pagination

Marker pagination is a strategy for APIs that use a marker or token to indicate the position in the
dataset, for example, `?markerToken=abc123&limit=20`.

Suppose your API endpoint is `http://www.mulesoft.com/users?markerToken=X&limit=Y`.

Define the operation:

```none
var getUsers : Operation<{markerToken?: String, limit: Number}, HttpResponse<{items: Array<{id: String, name: String, email: String}>, markerToken?: String}>, ResultFailure<HttpResponse, Error>, HttpConnection> = {
    name: "getUsers",
    displayName: "Get Users",
    executor: (parameter, connection) -> do {
        var markerParams = if (!isEmpty(parameter.markerToken))
            ("?markerToken=" ++ parameter.markerToken! ++ "&limit=" ++ parameter.limit)
            else ("?limit=" ++ parameter.limit)
        var response = connection({method: 'GET', path: "/users" ++ markerParams})
        ---
        if (response.status == 200)
          success(response as HttpResponse<{items: Array<{id: String, name: String, email: String}>, markerToken?: String}>)
        else
          failure(response)
    }
}
```

Decorate it for pagination:

```none
@OperationElement()
var getUsersPaginated = markerPaginated(
  getUsers,
  (page) -> page.body.items default [],
  (page) -> page.body.markerToken default "",
  (param, marker) -> (param update { case markerToken at .markerToken! -> marker })
)
```

If you want to expose only a subset of the input parameters, for example, only `limit`, you can use
`mapInputOperation`:

```none
// Expose only 'limit' as input, but propagate markerToken internally
var getUsersPaginatedCustom = getUsersPaginated mapInputOperation (param: {limit: Number}) -> param
```

### Hypermedia Pagination

Hypermedia pagination is a strategy for APIs that provide the URL for the next page in the response
body or headers. This strategy is supported when the next URL shares the same host and path as the
current URL but with different query parameters, for example,
`http://www.mulesoft.com/users?pageMarker=X&limit=Y` and the response body contains a `nextUrl`
field.

#### Same Endpoint for All Pages

Suppose your API endpoint is `http://www.mulesoft.com/users?pageMarker=X&limit=Y` and the response
body contains a `nextUrl` field.

Define the operation:

```none
var getUsers : Operation<{pageMarker?: String, limit?: Number}, HttpResponse<{items: Array<{id: String, name: String, email: String}>, nextUrl?: String}>, ResultFailure<HttpResponse, Error>, HttpConnection> = {
    name: "getUsers",
    displayName: "Get Users",
    executor: (parameter, connection) -> do {
        var response = connection({method: 'GET', path: "/users?pageMarker=" ++ (parameter.pageMarker default "") ++ "&limit=" ++ (parameter.limit default "")})
        ---
        if (response.status == 200)
          success(response as HttpResponse<{items: Array<{id: String, name: String, email: String}>, nextUrl?: String}>)
        else
          failure(response)
    }
}
```

Decorate it for pagination:

```none
@OperationElement()
var getUsersPaginated = hypermediaPaginated(
   getUsers,
   (page) -> page.body.items default [],
   (page) -> page.body.nextUrl default "",
   (param, nextUrl) -> parseQueryParameters(nextUrl)
)
```

If your operation input is a complex object, you can adjust the last lambda accordingly:

```none
type OperationInputType = {uri: Object, query: Object}

@OperationElement()
var getUsersPaginated = hypermediaPaginated(
   getUsers,
   (page) -> page.body.items default [],
   (page) -> page.body.nextUrl default "",
   (param, nextUrl) -> {uri: param.uri, query: parseQueryParameters(nextUrl)}
)
```

#### Different Endpoint for Next Page

Suppose your API uses two endpoints and the response body contains a `nextUrl` field.

- First page: `http://www.mulesoft.com/users`

- Next pages: `http://www.mulesoft.com/more/{queryLocator}`

Define the operations:

```none
var getUsers : Operation<{}, HttpResponse<{items: Array<{id: String, name: String, email: String}>, nextUrl?: String}>, ResultFailure<HttpResponse, Error>, HttpConnection> = {
    name: "getUsers",
    displayName: "Get Users",
    executor: (parameter, connection) -> do {
        var response = connection({method: 'GET', path: "/users"})
        ---
        if (response.status == 200)
          success(response as HttpResponse<{items: Array<{id: String, name: String, email: String}>, nextUrl?: String}>)
        else
          failure(response)
    }
}

var getMore : Operation<{queryLocator: String}, HttpResponse<{items: Array<{id: String, name: String, email: String}>, nextUrl?: String}>, ResultFailure<HttpResponse, Error>, HttpConnection> = {
    name: "getMore",
    displayName: "Get More",
    executor: (parameter, connection) -> do {
        var response = connection({method: 'GET', path: "/more/" ++ parameter.queryLocator})
        ---
        if (response.status == 200)
          success(response as HttpResponse<{items: Array<{id: String, name: String, email: String}>, nextUrl?: String}>)
        else
          failure(response)
    }
}
```

Decorate them for pagination:

```none
// Paginate the 'getMore' operation
var getMorePaginated = getMore paginated (param, page) -> {
    items: page.body.items default [],
    (nextPage: {
        args: {queryLocator: (splitBy(page.body.nextUrl, "/")[-1] default "")}
    }) if (!isEmpty(page.body.items) and !isEmpty(page.body.nextUrl))
}

// Use 'paginatedWithNextPageOp' to combine the first and next-page operations
var getUsersPaginated = paginatedWithNextPageOp(getUsers, getMorePaginated, (param, page) -> {
    items: page.body.items default [],
    (nextPage: {
        args: {queryLocator: (splitBy(page.body.nextUrl, "/")[-1] default "")}
    }) if (!isEmpty(page.body.items) and !isEmpty(page.body.nextUrl))
})
```
