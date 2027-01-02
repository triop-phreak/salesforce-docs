---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d911147c381542ef0306b0fdcdb31560fadf015caa5fc4746b37de0e4646f1be
title: Proxy Requests
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/pwa-kit-managed-runtime/guides/proxying-requests.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/proxying-requests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c96a62376a50284cea922acd41415b74327bdb70e51950072ce2874161161595
products:
  - B2C Commerce
---
# Proxy Requests

Managed Runtime's [proxy](https://en.wikipedia.org/wiki/Proxy_server) feature allows you to route requests to APIs hosted on different domains through the same domain as your storefront.  
![Associated diagram](https://developer.salesforce.com/docs/media/pwa-kit-managed-runtime/proxying-requests-diagram.png)

Why use the same domain as your storefront? Imagine your storefront is hosted at `www.northerntrailoutfitters.com` and you want to request B2C Commerce API from `api.commercecloud.salesforce.com`. Making this request without proxying involves extra configuration steps and isn’t as fast and observable as it could be with proxying. Let’s compare the two approaches:

| Without Proxying                                                                                                  | With Proxying                                                                              |
| :---------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------- |
| You must configure the API server to respond with cross-origin resource sharing (CORS) headers.                   | No extra configuration required for CORS.                                                  |
| API requests require an extra preflight request, slowing performance.                                             | No extra network requests made.                                                            |
| If the API server doesn’t cache responses, you lose an opportunity to boost performance significantly.            | You can instruct Managed Runtime’s CDN to cache specific requests.                         |
| If you don’t have access to the logs for the API server, it’s hard to measure how it affects overall performance. | All API requests that are routed through Managed Runtime’s CDN through proxies are logged. |

Now that you understand the value of using proxies, let’s explore the various methods for configuring them.

## Configure Proxy Paths

Choose one place for all proxy configurations: in the bundle configuration files, or the environment settings by using the admin interface or `ssr_proxy_configs` in the Managed Runtime API. When you deploy a bundle, Managed Runtime combines `ssrParameters.proxyConfigs` from the bundle with the proxy settings on the target environment. The check reads those entries from the bundle's configuration files, including `config/default.js`, as static values. An environment-specific configuration file doesn't exclude `default.js` from this check. The check doesn't use the runtime rules that choose one configuration file. See [Loading the Right Configuration](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/configuration-options.md#loading-the-right-configuration).

If the same path is defined in both places, deployment fails with this error:
`Cannot deploy bundle to target: proxy config path '<path>' would be used more than once.`

If you keep proxies in both places, list the same paths in the same order. Managed Runtime stores each proxy by its position in the list. A path that occupies a different position in each list counts as a second use of that path.

To make the environment the only source of truth, add the proxies in environment settings. Remove `proxyConfigs` from `config/default.js` and from any other bundle configuration file that lists them, and then push and deploy a new bundle. See [Configure Managed Runtime Environments](#configure-managed-runtime-environments).

### Configure the Local Development Environment

During local development proxies can be configured by editing the `mobify.ssrParameters.proxyConfigs` array in `<PROJECT_DIR>/config/default.js`. For example, to configure a proxy for the B2C Commerce API:

```json
{
  "proxyConfigs": [
    {
      "host": "<SHORT_CODE>.api.commercecloud.salesforce.com",
      "path": "api"
    }
  ]
}
```

The `proxyConfigs` array contains objects that define a proxy configuration with the following properties:

- `host`: the origin host that receives your requests.
- `path`: the name used in the request path to identify this proxy.

To make a proxy request in your application code, follow this pattern when building request paths: `/mobify/proxy/<PROXY_PATH>`.

**tip:** Choose proxy paths that make it easy to recognize which APIs you’re using.

Let’s look at an example request that uses `api` as the `path` value. By default, projects created with PWA Kit include proxy configuration that associates the `api` path with the B2C Commerce API.

```javascript
import {getAppOrigin} from 'pwa-kit-react-sdk/utils/url'

// `getAppOrigin` returns the correct origin for both local development and Managed Runtime environments.
fetch(`${getAppOrigin()}/mobify/proxy/api/categories/bikes`)
```

When you change proxy configuration during local development, you _must_ restart your local development server for the changes to take effect.

### Configure Managed Runtime Environments

**warning:** Support for HTTP proxy configurations is scheduled for retirement on **August 31, 2026**. After that date, only HTTPS proxy configurations are supported. Update any existing HTTP proxy configurations to use HTTPS before this date to avoid disruptions.

Add proxy paths in the environment settings by using the admin interface or `ssr_proxy_configs` in the Managed Runtime API.

#### Use Runtime Admin

To configure proxies for a Managed Runtime environment using our web-based admin tool, follow these steps:

1.  Log in to the [Runtime Admin](https://runtime.commercecloud.com).
2.  Click your project.
3.  Click an environment.
4.  Click **Environment Settings** from the left navigation menu.
5.  In the **Advanced** section, click **Edit**.
6.  Under **Proxy Configs**, click **Add New Proxy**.
7.  Enter the path, protocol, and host.
8.  Repeat for up to 8 proxy configurations.
9.  Go back to the start of the **Advanced** section and click **Update**.
10. Wait for the bundle to finish redeploying.
11. Verify that the proxy configuration is working as expected.

![Screenshot of Runtime Admin](https://developer.salesforce.com/docs/media/pwa-kit-managed-runtime/runtime-admin.png)

#### Use the Managed Runtime API

You can also configure proxies for Managed Runtime environments programmatically using the [`projects_target_partial_update`](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/references/mrt-admin?meta=projects_target_partial_update) endpoint. _The Managed Runtime API often uses the term “target” instead of “environment,” but both terms refer to the same thing._

Here’s an example request that updates an environment to include a proxy configurations for the `api` and `ocapi` paths:

Use the [B2C CLI](https://developer.salesforce.com/docs/commerce/b2c-commerce/guides/b2c-developer-tooling.md):

```bash
export MRT_API_KEY="$API_KEY"

npx @salesforce/b2c-cli mrt env update \
  --project "$PROJECT" --environment "$ENVIRONMENT" \
  --proxy api=api.commercecloud.salesforce.com \
  --proxy ocapi=aaaa-001.dx.commercecloud.salesforce.com
```

Alternatively, use the API:

```bash
curl "https://cloud.mobify.com/api/projects/$PROJECT/target/$ENVIRONMENT/" \
  --request 'PATCH' \
  --header "Authorization: Bearer $API_KEY" \
  --data '{
            "ssr_proxy_configs": [
                {
                    "host": "api.commercecloud.salesforce.com",
                    "path": "api",
                },
                {
                    "host": "aaaa-001.dx.commercecloud.salesforce.com",
                    "path": "ocapi"
                }
            ]
          }'
```

When creating or updating environments, the JSON request body accepts an array of proxy configuration objects from a field called `ssr_proxy_configs`. Proxy configuration objects include `host` and `path`, like in [configuration files](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/configuration-options.md).

## Avoid Downtime in Production

To avoid downtime, the steps for adding or removing proxies in a production environment must be done in a specific order.

To **add a proxy** to a production environment:

1. Edit the environment settings for the production environment using Runtime Admin or the Managed Runtime API. (Follow the instructions described earlier.)
2. Add the new proxy to the environment settings and save your edits.
3. Update your PWA Kit code to use the new proxy.
4. Push a new bundle of your PWA Kit code to Managed Runtime.
5. Deploy the new bundle.

To **remove a proxy** from a production environment:

1. Update your PWA Kit code to use the new proxy.
2. Push a new bundle of your PWA Kit code to Managed Runtime.
3. Deploy the new bundle.
4. Edit the environment settings for the production environment using Runtime Admin or the Managed Runtime API. (Follow the instructions described earlier.)
5. Remove the new proxy from the environment settings and save your edits.

## Override Local Proxy Configurations with Environment Variables

In local development, you can override the proxy configurations using environment variables.

Set an environment variable called `SSR_PROXY1` to override the first element in the `proxyConfigs` array, set one called `SSR_PROXY2` to override the second element, and so on.

Here's how it works: If the environment variable `SSR_PROXY1` is set to `https://api-staging.example.com/api`, it replaces the first element in the `proxyConfigs` array with the following proxy configuration object:

```json
{
  "host": "api-staging.example.com",
  "path": "api"
}
```

These environment variables are commonly used with the `npm start` command during local development to use different instances of the API host, such as staging or production. Here’s an example that overrides the first proxy configuration object so that the `api` path routes requests to a staging instance:

```bash
SSR_PROXY1=https://api-staging.example.com/api npm start
```

## Look Up the Current Proxy Configuration

After proxy settings have been configured, you can look them up using the utility function `getProxyConfigs` from the PWA Kit React SDK. For example, you can use a different client ID, depending on the environment that your code is running in:

```javascript
import {getProxyConfigs} from 'pwa-kit-react-sdk/ssr/universal/utils.js'

const HOST_TO_CLIENT_ID = {
  'api-staging.example.com': 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
  default: 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'
}

const CLIENT_ID = (function getClientId() {
  const {host} = getProxyConfigs().find((c) => c.path === 'api')
  return HOST_TO_CLIENT_ID[host] || HOST_TO_CLIENT_ID['default']
})()
```

## Request and Response Modifications

When a request is proxied, both the request to the origin and the response from the origin are both modified to make them work transparently with your application code.

**note:** The examples provided in this section assume that the app is hosted at `www.northerntrailoutfitters.com` and that it’s configured to proxy requests to `api.commercecloud.com.`

### Request Modifications

The following modifications are applied to the request before sending it to the host:

- Remove the `/mobify/proxy/<PROXY_PATH>/` prefix.
- Add an HTTP header of `X-Mobify: true`.

Proxied requests forward all query string parameters and headers, including cookies. This includes `x-sfdc-access-control` headers, which are forwarded to SCAPI origins. The `x-forwarded-for` header is preserved and not modified by the proxy.

The `User-Agent` header forwarded to your backend depends on the **Proxy User Agent** setting for the environment:

- **Browser** (default): The shopper's original User-Agent header is forwarded, including device and browser details. Use this if your backend personalizes responses or enforces policies based on the client device or browser.
- **Infrastructure**: The User-Agent is replaced with the Amazon CloudFront infrastructure value, hiding shopper device details from your backend.

You can set the default Proxy User Agent for new environments in **Project Settings**, or override it per environment in **Environment Settings > Advanced**. See [Managed Runtime Administration](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/managed-runtime-administration.md) for steps.

### Response Modifications

The following modifications are applied to the response before sending it to the client:

- Add an HTTP header of `X-Request-Url: <URL>` with the URL that was requested.
- If the response is a redirect and the response’s `Location` header whose `host` matches the proxy’s `host`, then `host` is prefixed with `/mobify/proxy/<PROXY_PATH>/`.
- If the response contains `Set-Cookie` headers whose `domain` matches the `host` of the proxy, they’re updated to match it. For example, `Set-Cookie: key=val; domain=api.commercecloud.com` is updated to `Set-Cookie: key=val; domain=www.northerntrailoutfitters.com`.
- If the response contains an `Access-Control-Allow-Origin` header whose value matches the proxy’s `host`, it’s updated to `Access-Control-Allow-Origin: https://www.northerntrailoutfitters.com`.

To test your modifications, configure a proxy configuration with [httpbin.org](http://httpbin.org/) as the host. When you make a request to through that proxy, it echoes back any headers that it receives.

## Improve Proxy Performance with Caching

By default, proxied requests are uncached by the CDN. This default allows proxies requests to be used transparently in your code, without having to worry about incorrectly caching responses.

When you _do_ want a proxied request to be cached by the CDN, change the path prefix used in your request from `proxy` to `caching`.

**note:** Caching proxies aren’t suitable for use with the B2C Commerce API. Instead use its [SCAPI Caching](https://developer.salesforce.com/docs/commerce/commerce-api/guide/server-side-web-tier-caching.html) feature.

### Caching Details

Cached proxy requests differ from standard proxy requests in the following way:

- The `Cookie` HTTP header is removed.

Cached responses differ from standard responses in the following way:

- Any `Set-Cookie` HTTP headers are removed.

Cached responses include the following HTTP headers so that when the values of these headers vary, the responses are cached separately:

- `Accept`
- `Accept-Charset`
- `Accept-Encoding`
- `Accept-Language`
- `Authorization`
- `Range`

Responses that include other HTTP headers are _not_ cached separately when their values vary.

## Constraints

Proxies have different constraints than the [App Server](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/mrt-overview.html#constraints).

- Proxy configurations must use HTTPS. HTTP proxy support is scheduled for retirement on **August 31, 2026**.
- The execution time for proxy requests is limited to 30 seconds. If a response from the origin doesn’t complete in this time, a [HTTP 504](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/504) is returned.
- The origin must provide a valid certificate and support using [TLS 1.2](https://en.wikipedia.org/wiki/Transport_Layer_Security) or greater otherwise a [HTTP 502](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/502) is returned. You can check whether your origins TLS support using [SSL Labs](https://www.ssllabs.com/ssltest/) tool.
- There is no limit to request or response sizes.
- Proxied requests can use the `Cookie` header. Proxied responses can include the `Set-Cookie` header.
- The proxied host must be publically addressable. If the proxied host is only accessible from within a private network or blocked like demandware.net hosts, then an HTTP error will be returned.
- The caching proxy only supports `HEAD`, `GET`, and `OPTIONS` methods. `POST` requests aren't supported.

## Next Steps

Now that you understand how and why to use proxies in your commerce app, keep exploring the [PWA Kit documentation](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/getting-started.md).
