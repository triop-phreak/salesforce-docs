---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4846d553df59c4d0fe737dc5daf956cbcd1ce8bf51bc9bef8f87cf02d234b131
title: Spike Control Policy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/policies-included-spike-control.md
canonical_url: https://docs.mulesoft.com/gateway/latest/policies-included-spike-control
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4e541591f3af602d28a4afe59a03437acc76b003667d0b89146df1bda25381d8
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.15"
latest: true
---
---
product: Omni Gateway
version: 1.15
is-latest-version: true
keywords: spike control, api gateway, flex gateway, gateway, policy
---

# Spike Control Policy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Policy Name</strong></p></td><td><div><div><p>Spike Control</p></div></div></td></tr><tr><td><p><strong>Summary</strong></p></td><td><div><div><p>Regulates API traffic</p></div></div></td></tr><tr><td><p><strong>Category</strong></p></td><td><div><div><p>Quality of Service</p></div></div></td></tr><tr><td><p><strong>First Omni Gateway version available</strong></p></td><td><div><div><p>v1.0.0</p></div></div></td></tr><tr><td><p><strong>Release Notes</strong></p></td><td><div><div><p><a href="https://docs.mulesoft.com/release-notes/gateway/policies/spike-control-release-notes">Spike Control</a></p></div></div></td></tr><tr><td rowspan="4"><p><strong>Returned Status Codes</strong></p></td><td><div></div></td></tr><tr><td><div><div><p>429 - The number of requests by HTTP APIs exceeded the configured limit. Request rejected after specified number of reattempts.</p></div></div></td></tr></tbody></table>

## Summary

The Spike Control policy regulates your API request traffic by limiting the number of messages
processed by an API. The policy ensures that the number of messages processed within a specified
time does not exceed the limit that you configure. If the number is exceeded, the request is queued
for retry based on you have configured the policy.

## Configure Policy Parameters

The Spike Control policy does not perform quota enforcement. The configuration parameters are
restricted to protect the API and backend. Therefore, to ensure maximum performance, configure these
parameters to the lowest possible value.

### Omni Gateway Local Mode

When you apply the policy via declarative configuration files, Refer to the following policy
definition and table of parameters:

\- policyRef: name: spike-control-flex config: maximumRequests: <int> // REQUIRED, default: 1
timePeriodInMilliseconds: <int> // REQUIRED, default: 1000 delayTimeInMillis: <int> // REQUIRED,
default: 1000 delayAttempts: <int> // REQUIRED, default: 1 queuingLimit: <int> // OPTIONAL, default:
0 exposeHeaders: <bool> // OPTIONAL, default: false

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required or Optional</th><th>Default Value</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><code>maximumRequests</code></p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div><div><p>1</p></div></div></td><td><div><div><p>Number of allowed requests in the time window</p></div></div></td></tr><tr><td><div><div><p><code>timePeriodInMilliseconds</code></p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div><div><p>1000</p></div></div></td><td><div><div><p>Time window size</p></div></div></td></tr><tr><td><div><div><p><code>delayTimeInMillis</code></p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div><div><p>1000</p></div></div></td><td><div><div><p>The amount of time for which each request is retained before retrying, in the event there is no quota remaining</p></div></div></td></tr><tr><td><div><div><p><code>delayAttempts</code></p></div></div></td><td><div><div><p>Required</p></div></div></td><td><div><div><p>1</p></div></div></td><td><div><div><p>The number of times a request is retried before it is rejected</p></div></div></td></tr><tr><td><div><div><p><code>queuingLimit</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p>0</p></div></div></td><td><div><div><p>The number of requests that can be queued at the any given time</p></div></div></td></tr><tr><td><div><div><p><code>exposeHeaders</code></p></div></div></td><td><div><div><p>Optional</p></div></div></td><td><div><div><p><code>false</code></p></div></div></td><td><div><div><p>Enable it only for internal APIs. Allows the policy to return information about the algorithm behavior in the X-RateLimit headers</p></div></div></td></tr></tbody></table>

#### Resource Configuration Example

\- policyRef: name: spike-control-flex config: queuingLimit: 0 exposeHeaders: true
delayTimeInMillis: 1000 timePeriodInMilliseconds: 1000 delayAttempts: 1 maximumRequests: 100000

### Managed Omni Gateway and Omni Gateway Connected Mode

When you apply the policy from the UI, the following parameters are displayed:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Element</th><th>Description</th><th>Required</th></tr></thead><tbody><tr><td><div><div><p>Number of Reqs</p></div></div></td><td><div><div><p>The number of requests allowed (in milliseconds) in the specified window</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p>Time Period</p></div></div></td><td><div><div><p>The number of milliseconds, within which a request must be processed</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p>Delay Time in Milliseconds</p></div></div></td><td><div><div><p>The amount of time for which each request is retained before retrying (in milliseconds) in case there is no quota remaining</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p>Delay Attempts</p></div></div></td><td><div><div><p>The number of times a request is retried before it is rejected</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr><tr><td><div><div><p>Queuing Limit</p></div></div></td><td><div><div><p>The number of requests that can be queued at the any given time</p></div></div></td><td><div><div><p>No</p></div></div></td></tr><tr><td><div><div><p>Expose Headers</p></div></div></td><td><div><div><p>Enable it only for internal APIs, allows the policy to return information about the algorithm behavior in the X-RateLimit headers</p></div></div></td><td><div><div><p>No</p></div></div></td></tr><tr><td><div><div><p>Method &amp; Resource conditions</p></div></div></td><td><div><div><p>The option to add configurations to only a select few or all methods and resources of the API</p></div></div></td><td><div><div><p>Yes</p></div></div></td></tr></tbody></table>

To enforce request quotas, see the
[Rate Limiting: SLA-Based Policy](https://docs.mulesoft.com/gateway/latest/policies-included-rate-limiting-sla) and
[Rate Limiting Policy](https://docs.mulesoft.com/gateway/latest/policies-included-rate-limiting).

## How This Policy Works

The Spike Control policy uses a _Sliding Window Algorithm_ which reduces spikes in traffic and
protects the gateway instance. The window self-adjusts its display size to accommodate results over
time.

If the current window has no remaining request quota, without closing the connection to the client,
the Spike Control policy allows requests to be queued for processing later. For your policy to queue
the requests, you must configure the policy parameters, as shown in the following example:

- `Time Period`: 1 second

- `Number of Reqs`: 2

- `Delay Time in Milliseconds`: 499 milliseconds

- `Delay Attempts`: 1

- `Queuing Limit`: 5

Queuing a request requires retaining a thread and an HTTP connection. When you specify a
`Queuing Limit` for the policy, the parameter protects the gateway from running out of resources and
ensures that the API does not fail in case of an attack.

## Request Timelines

The following diagram illustrates the lifespan of each request accepted by the algorithm, using the
configuration defined in the previous section:

![A timeline that shows accepted, rejected, and queued requests](/mulesoft/current/en-us/gateway/latest/_images/spike-control.png)

1.  The first two requests are accepted and the available quota is now 0.

    The quota increases to 1 after one second (the `window size` value) passes from request #1.

2.  Request #3 arrives.

    Because no quota is available, the request is queued for 499 milliseconds.

3.  Request #4 arrives.

    Because there still is no quota available, the request is queued for 499 milliseconds.

4.  Shortly before request #3 is retried, request #1 ages a second and its quota is released because
    it falls out of the window.

5.  Quota is now 1, and request #3 is reprocessed successfully.

    Quota returns to 0 until request #2 ages 1 second.

6.  Request #4 delay concludes and it must be reprocessed.

    Request #4 is rejected. Requests #2 and #3 have not aged a second yet and there is no quota
    available. Request #4 have no more delays.

7.  Request #5 arrives.

    Because request #2 has already aged more than a second, the request is accepted.

This example illustrates request delays and how queuing regulates spikes in traffic. In
high-contention scenarios, the backend continues to function properly (it serves no more than X
requests in the last Y milliseconds).

Users querying the API might still see their requests being served, but with higher latency. The
exact configuration for the policy depends exclusively on your API and its throughput.

## FAQ

**When does the sliding window start?**

The window starts with the first request after the policy is successfully applied.

**What type of window does the algorithm use?**

The algorithm uses a sliding window that monitors transactions for the amount of time that you
configure in the policy.

**What happens when the quota is exhausted?**

When the request quota is exhausted, the Spike Control policy queues the request and retries as
configured. The request is rejected if no quota is remaining after several retries. Quota for other
requests is available only after the first request exceeds the time limit configured in the policy;
in this way, requests are processed in cycles.

**Can I configure multiple windows?**

No. The Spike Control policy ensures that the backend server does not serve more requests than it
can handle. If you need accountability, use either Rate-Limiting SLA or Rate Limit policies instead.

**What does each response header mean?**

Each response header has information about the current state of the request:

- X-Ratelimit-Remaining: The amount of quota currently available

- X-Ratelimit-Limit: The maximum available requests per window

- X-Ratelimit-Reset: The remaining time, in milliseconds, until the oldest request ages enough to
  fall outside of the sliding window.

  If quota is still available, the header is set to 0 (zero) because the algorithm can still serve
  new requests.

By default, the X-RateLimit headers are disabled in the response. You can enable these headers by
selecting **Expose Headers** when you configure the policy.

**When should I use Rate Limiting instead of Rate Limiting SLA or Spike Control?**

Use Rate Limiting and Rate-Limiting SLA policies for accountability and to enforce a hard limit to a
group (using the identifier in Rate Limiting) or to a client application (using Rate Limiting-SLA).
If you want to protect your backend, use the Spike Control policy instead.
