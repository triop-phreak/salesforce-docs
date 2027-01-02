---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 38c8def17d8eae938da19c0c4a5894ef764b576b62112bdd810784911906f226
title: Switch Traffic and Monitor the Migration
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/ch2-migration-validate-switch.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/ch2-migration-validate-switch
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dbd33f49debc7fd8186c9052e673eb0c9850f3ef1713e0261ff983a5d8bfa383
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
---
product: CloudHub 2.0
---

# Switch Traffic and Monitor the Migration

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Identify your traffic source, switch traffic from CloudHub to CloudHub 2.0 in stages, monitor
application health against rollback thresholds, and account for how API policies behave during the
split.

## Understand Your Traffic Source

Your traffic source determines which DNS record CloudHub updates to manage traffic flow between your
CloudHub and CloudHub 2.0 applications during migration.

CloudHub receives traffic from two main sources.

- Shared Load Balancer (SLB): Associated with the default endpoints of your CloudHub app. The SLB
  handles traffic switching if the ingress configuration includes the default CloudHub app endpoint
  in the format `<app_name>.<region>.cloudhub.io`.

- Dedicated Load Balancer (DLB): Associated with vanity domains configured for your CloudHub app. If
  the default CloudHub endpoint is missing and you configured a vanity domain or an
  `anypointdns.net` endpoint, the DLB switches the traffic.

> [!NOTE] If your CloudHub 1.0 application has the default endpoint configured, traffic switches at
> the SLB. To switch traffic from the DLB instead, remove the CloudHub 1.0 default endpoint, apply
> changes, and then change the traffic switch percentage.

### DLB with HTTPS Traffic Switching

For applications using a DLB and expecting HTTPS traffic.

1.  Enable the **Last-Mile Security** setting in the **Ingress** tab of the deployment settings for
    the CloudHub 2.0 application.

2.  Enable **Upstream TLS 1.2** or higher in your DLB settings.

3.  Verify that vanity domains on CloudHub 2.0 match those on the CloudHub application to prevent
    dropped traffic.

### DLB with HTTP Traffic Switching

For applications using a DLB and expecting HTTP traffic.

1.  Add a firewall rule allowing HTTP from the local private network.

> [!WARNING] The CloudHub DLB routes requests from clients to Mule applications deployed within the
> VPC. The DLB sends requests to a Mule application and uses the HTTP Host header to find the
> certificate endpoint that matches the request. Then, the DLB uses the URL mapping rules for that
> endpoint to send the request to the Mule application. If the request doesn’t match any certificate
> configured on the DLB, then the DLB uses the "default" certificate endpoint to match the request
> against its URL mapping rules. During traffic switching, CloudHub 2.0 doesn’t contain mapping
> rules for this unmatched host within the default certificate.

### SLB with HTTPS Traffic Switching

For applications using an SLB and expecting HTTPS traffic.

- Enable the **Last-Mile Security** setting in the **Ingress** tab of the deployment settings for
  the CloudHub 2.0 application.

### SLB with HTTP Traffic Switching

For applications using an SLB and expecting HTTP traffic.

1.  Enable the **Accept HTTP** option within the **Advanced** tab of your private space settings.

2.  Add a firewall rule allowing HTTP from any source.

## Switch Traffic to CloudHub 2.0

After you deploy your CloudHub 2.0 application, test it by directing traffic to it and verifying
network connectivity and application behavior.

To avoid updating client applications, use the same domains in CloudHub 2.0. Choose one of these
options.

- Customer-managed: Switch the app’s [DNS](https://docs.mulesoft.com/cloudhub-2/ch2-config-endpoints-paths) to point to CloudHub 2.0.

- MuleSoft-managed: Carry over vanity URLs while incrementally switching a percentage of traffic
  from CloudHub to CloudHub 2.0.

> [!NOTE] You can also use APIs for
> [application linking](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/amc-application-manager/minor/4.1/console/method/%231340/)
> using the `upgradeData` object while creating CloudHub 2.0 deployments, and for
> [traffic switching](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/amc-application-manager/minor/4.1/console/method/%231736/)
> using the newly introduced endpoint.

### Gradually Switch Traffic

Shift a percentage of traffic from CloudHub to CloudHub 2.0 in Runtime Manager, or automate the
shift with the REST API.

> [!IMPORTANT] Restart your DLB before initiating traffic switching.

> [!NOTE] Switching application traffic requires the CloudHub Network Administrator permission.
> Without this permission, the traffic switching fails. For more information about assigning
> permissions, see
> [Permissions by Product in Anypoint Platform](https://docs.mulesoft.com/access-management/permissions-by-product).

> [!IMPORTANT] Keep the CloudHub application in the STARTED state until the link between CloudHub
> and CloudHub 2.0 is successfully established. Stopping the CloudHub application before the link is
> established can cause traffic disruptions.

To gradually switch traffic from CloudHub to CloudHub 2.0.

1.  In **Runtime Manager**, go to **Finish Upgrade**.

2.  Select the percentage of traffic to direct from CloudHub to CloudHub 2.0, and click **Save
    Changes**.

> [!NOTE] If failures occur during this stage, roll back to CloudHub.

#### Automate Traffic Switching via REST API

Use the
[AMC Application Manager API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/amc-application-manager/)
to automate traffic switching.

1.  Get an access token.

    ```bash
    curl -X POST https://anypoint.mulesoft.com/accounts/login \
      -H "Content-Type: application/json" \
      -d '{
        "username": "YOUR_USERNAME",
        "password": "YOUR_PASSWORD"
      }'
    ```

2.  Switch traffic percentage

    Use the traffic switching endpoint to set the percentage of traffic directed to CloudHub 2.0.

```bash
curl -X PUT \
  https://anypoint.mulesoft.com/amc/application-manager/api/v2/organizations/{orgId}/environments/{envId}/deployments/{deploymentId}/upgradedata/trafficswitching \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "switchedTraffic": 25
  }'
```

> [!NOTE] Find the current endpoint path and request body in the
> [AMC Application Manager API reference](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/amc-application-manager/minor/4.1/console/method/%231736/).
> Verify the endpoint path and parameters against the latest API documentation before using them in
> automation scripts.

Example automation script: The increments and durations are illustrative. Adjust them to your risk
tolerance and app type.

```bash
#!/bin/bash
# Gradual traffic switching automation
# Switches traffic in increments with validation pauses

ORG_ID="your-org-id"
ENV_ID="your-env-id"
DEPLOYMENT_ID="your-deployment-id"
TOKEN="your-access-token"
BASE_URL="https://anypoint.mulesoft.com/amc/application-manager/api/v2"

for PERCENT in 10 25 50 75 100; do
  echo "Switching to ${PERCENT}% traffic..."
  curl -X PUT \
    "${BASE_URL}/organizations/${ORG_ID}/environments/${ENV_ID}/deployments/${DEPLOYMENT_ID}/upgradedata/trafficswitching" \
    -H "Authorization: Bearer ${TOKEN}" \
    -H "Content-Type: application/json" \
    -d "{\"switchedTraffic\": ${PERCENT}}"

  echo "Traffic at ${PERCENT}%. Monitor for errors before you proceed."
  echo "Press Enter to continue to next increment..."
  read -r
done
```

### Recommended Traffic Switching Timeline

Increase traffic in stages, and observe each stage for the recommended duration before you proceed.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Traffic Percentage</th><th>Duration</th><th>Purpose</th></tr></thead><tbody><tr><td><p>10%</p></td><td><p>24 hours</p></td><td><p>Smoke test with minimal traffic. Verify basic connectivity and application behavior.</p></td></tr><tr><td><p>25%</p></td><td><p>48 hours</p></td><td><p>Increased load. Monitor error rates and response times.</p></td></tr><tr><td><p>50%</p></td><td><p>72 hours</p></td><td><p>Balanced split. Validate performance under significant load. Watch for API policy rate-limiting doubling.</p></td></tr><tr><td><p>75%</p></td><td><p>24 hours</p></td><td><p>Majority on CloudHub 2.0. Confirm stability before full cutover.</p></td></tr><tr><td><p>100%</p></td><td><p>7 days minimum</p></td><td><p>Full cutover. Monitor for any remaining issues before decommissioning.</p></td></tr></tbody></table>

The estimated time before cleanup is about 14 days.

### Risk-Based Switching Strategies

The right switching pace depends on the application’s risk profile and workload type.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Application Type</th><th>Strategy</th><th>Rationale</th></tr></thead><tbody><tr><td><p>Low-risk (low traffic, non-critical)</p></td><td><p>Fast switching (~5 days)</p></td><td><p>Lower blast radius allows faster progression through traffic percentages.</p></td></tr><tr><td><p>High-risk (high traffic, revenue-critical)</p></td><td><p>Slow switching (15+ days)</p></td><td><p>Extended observation at each percentage level to catch subtle issues.</p></td></tr><tr><td><p>Batch/scheduled jobs</p></td><td><p>All-or-nothing</p></td><td><p>Don’t use gradual traffic switching for scheduled jobs. Splitting traffic risks duplicate execution. Switch directly from 0% to 100%.</p></td></tr></tbody></table>

## Monitor and Validate

Monitor application health and performance during the cutover, and use defined thresholds to decide
when to roll back.

### What to Monitor

Track the following metrics during traffic switching.

- Error rates: Compare against the baseline from CloudHub.

- Response times: Track latency changes.

- CPU and memory usage: Verify that replicas are appropriately sized.

- Request rate: Confirm that traffic is arriving at expected levels.

### Threshold Guidance

Compare error rate and response time against your CloudHub baseline to decide when to warn or roll
back.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Metric</th><th>Warning</th><th>Rollback</th></tr></thead><tbody><tr><td><p>Error rate increase</p></td><td><p>&gt;5% increase over baseline</p></td><td><p>&gt;20% increase over baseline</p></td></tr><tr><td><p>Response time increase</p></td><td><p>&gt;25% increase over baseline</p></td><td><p>&gt;50% increase over baseline (critical)</p></td></tr><tr><td><p>Performance degradation</p></td><td><p>—</p></td><td><p>&gt;2x degradation from baseline</p></td></tr></tbody></table>

### When to Roll Back Immediately

Roll back to CloudHub if you see either of these conditions.

- Sustained 5xx errors (500, 502) exceeding the baseline, not isolated occurrences. See
  [502 Bad Gateway During Traffic Switch](https://docs.mulesoft.com/cloudhub-2/ch2-migration-troubleshoot#_502_bad_gateway_during_traffic_switch)
  for common causes to rule out before rolling back.

- Performance degradation greater than 2x baseline

### When Not to Roll Back

Some behaviors are expected during traffic switching and don’t require a rollback.

- API policy caching differences (see
  [Manage API Policies During Traffic Switching](#manage-api-policies-during-traffic-switching))

- Temporary rate-limit counter resets when traffic shifts

## Manage API Policies During Traffic Switching

When you apply API policies to your new application, they begin with a clean internal status.

### Policies Unchanged by the Migration

These policies don’t rely on internal status, and their behavior remains consistent.

- http-basic-authentication

- cors

- client id enforcement

- Header injection

- Header removal

- ip-allowlist

- ip-blocklist

- ldap-authentication

- message-logging

- json-threat-protection

- xml-threat-protection

### Policies Affected by Internal Status (Caching)

These policies rely on internal status to cache data.

- external-oauth2-access-token-enforcement

- openam-access-token-enforcement

- openidconnect-access-token-enforcement

- pingfederate-access-token-enforcement

- mule-http-caching-policy

- jwt-validation

When transitioning to the new application, these policies either trigger additional requests to the
origin servers or have different cached values depending on which application receives the requests.

### Policies Affected by Internal Status (Request Counting)

These policies track the number of processed requests and sometimes exhibit unexpected behavior
during the transition to the new application.

- rate-limiting

- rate-limiting-sla-based

- spike-control

If there’s a hard change in traffic from one application to the other, policy counters behave as if
they were reset. In a balanced round-robin traffic distribution, the effective number of requests
sometimes doubles because each application maintains an independent counting mechanism.

### Rate-Limiting Mitigation

The effective rate limit can double during a split. Use one of these approaches to mitigate it.

Problem: The effective rate limit doubles during a 50/50 traffic split because each app (CloudHub
and CloudHub 2.0) maintains independent policy counters, and each maintains per-replica counters.

Solutions.

- Configure half the rate limit on both the CloudHub 1.0 and CloudHub 2.0 applications during the
  split.

- Accept temporarily doubled limits during the transition.

- Apply rate-limiting policies only after 100% cutover and consolidate back to full limits.

### Autodiscovery

Autodiscovery connects a deployed Mule application with an API defined in API Manager. Throughout
the migration, both your CloudHub and CloudHub 2.0 applications link to the same API.

During the CloudHub to CloudHub 2.0 application migration, traffic gradually shifts, and both
applications are active simultaneously. To maintain consistent policy enforcement, configure
equivalent policies on your CloudHub 2.0 application’s API instance during traffic switching.

## See Also

- [Migrate Applications](https://docs.mulesoft.com/cloudhub-2/ch2-migration-apps)

- [Finalize and Decommission](https://docs.mulesoft.com/cloudhub-2/ch2-migration-finalize)

- [Troubleshoot Migration Issues](https://docs.mulesoft.com/cloudhub-2/ch2-migration-troubleshoot)

- [Configuring Endpoints and Paths for Apps Deployed to a Private Space](https://docs.mulesoft.com/cloudhub-2/ch2-config-endpoints-paths)

- [Permissions by Product in Anypoint Platform](https://docs.mulesoft.com/access-management/permissions-by-product)
