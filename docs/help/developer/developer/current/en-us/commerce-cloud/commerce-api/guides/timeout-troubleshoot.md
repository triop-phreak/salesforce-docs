---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d761d0da9ad3fab45e921d014b6dd55ca3b441eeae383f6199761d44d03a0bb
title: Troubleshoot Request Timeouts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/guides/timeout-troubleshoot.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/timeout-troubleshoot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10e9e92e8e02e3ea7208a0a5eec896f571e492710ea2d16718b1a4c6a7c56916
products:
  - B2C Commerce
---
# Troubleshoot Request Timeouts

Gateway timeouts can occur for various reasons. Use the following steps to identify the root cause of a timeout:

For detailed information on timeouts, see [Timeouts and Limits](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/timeouts-limits.md).

## Step 1: Identify Your Request

Every SCAPI response has a `correlationID` response header that you can use to [identify and track request details](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/scapi-logs-request-tracking.md#investigate-by-correlation-id) for the request.

Determine the `correlationID` from your request with the timeout and gather log information:

1. In Business Manager, click App Launcher ![App Launcher](https://developer.salesforce.com/docs/media/shared/appLauncher.png) and then select **Administration** > **Site Development** > **Development Setup**.
2. In the **Log Files** section, select **Log Center**.
3. Select the **Day of Year**.
4. For **LCQL**, enter `correlationID`.
5. Make a note of the **API-Family** and **API** values for the next step.

## Step 2: View Request Processing Time

Check for response times or processing times that are close to the timeout limits using Reports & Dashboards (CIP) data:

1. In Business Manager, click App Launcher ![App Launcher](https://developer.salesforce.com/docs/media/shared/appLauncher.png) and then select **Merchant Tools** > **Select your site**.
2. Go to **Analytics** > **Reports and Dashboards**.
3. Check the **Average Response time** for your API.

An average response time that is close to the timeout threshold might exceed the limit under high load.
Timeout errors with a low average response time indicates occasional responses exceeding the limit.
Although uncommon, network issues can also cause timeout issues.

## Step 3: Gather Additional Request Details

To find the root cause of a gateway timeout, additional request details are needed:

- request details
- response details
- **customApi script**, if the request is a custom API request
- **hooks** executed during request processing including **hook execution time for each hook**

Try to reproduce the suspicious request with `verbose` logging enabled. For details, see: [Additional request details](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/scapi-logs-request-tracking.md#investigate-by-correlation-id).
The Log Center provides request details via `verbose` log filter. Therefore, use the `correlationID` and the log level category `scapi.verbose` together.

## Step 4: Check For Errors

In Log Center, using the query hits, filter for `errors` to find errors that occurred during request processing.

[Investigating script errors](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/custom-api-circuit-breaker.md#investigate-script-errors)

Check if those errors occur regularly and try to correlate them to long running requests.

## Step 5: Identify Customized Code Executed During Request Processing

Hooks or custom scripts executed in Custom APIs might be the root cause of the timeout.

APIs that include hooks are always slower than APIs without hooks, because there is additional code to execute. Furthermore, Custom APIs and hooks contain a Circuit Breaker mechanism, which blocks API requests when a specific error threshold is exceeded.

[Circuit-breaker](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/custom-api-circuit-breaker.md#how-it-works)

Check the Log Center query hits for the following exception types:

- HookInvocationException
- HookCircuitBreakerException
- CustomApiInvocationException

Select the stacktrace to locate the `Caused by` section, which can contain information about the root cause of failures. Some possible causes include:

- External requests that exceed a timeout
- Complex computations
- Script errors

**note:** A 504 response code returned by the API gateway might not be the same response code as displayed in the Log Center.

## Step 6: Improve Code and Customizations

Use the [code profiler](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/code-profiler.md) to monitor performance and locate performance bottlenecks.

Use additional log statements and metrics to gather more details.

General guidance:

- Check requested expansions and only select required data. For details, see [SCAPI Caching](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/server-side-web-tier-caching.md).
- Only request required availability and personalized data.
- Use caution with resource identifiers that allow multiple values such as category IDs or product IDs. These can result in a large amount of response data and increased response time.

Client side guidance:

- [Use compression](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-site-performance.html#use-compression).
- Reuse authentication tokens.
- Avoid external requests or use async processing (jobs).
- Avoid complex processing and computations.
