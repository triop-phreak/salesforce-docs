---
product: Omni Gateway
version: 1.15
is-latest-version: true
---

# Configuring Omni Gateway Distributed Tracing in Local Mode

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

OpenTelemetry provides a unified standard for instrumenting, generating, collecting, and exporting
telemetry data across distributed systems. Omni Gateway supports OpenTelemetry, enabling you to
configure the generation of distributed tracing data for all API traffic managed by the gateway.
This integration delivers deep visibility into API request flows, making it easier to analyze system
behavior, troubleshoot issues, and understand interactions between Omni Gateway APIs and external
services.

Tracing enables you to track Omni Gateway API interactions. When multiple systems and services are
involved, distributed tracing tracks API requests as they flow through distributed environments,
providing a comprehensive view of the API’s execution.

You can export Omni Gateway trace data to third-party observability and analytics platforms, such as
New Relic, Azure Monitor, Splunk, or any OpenTelemetry-compliant tool. Omni Gateway can send traces
directly to an OpenTelemetry endpoint, or, for gateways connected to Anypoint Platform, send traces
to Anypoint Monitoring, where the Anypoint Monitoring Telemetry Exporter forwards them to
third-party providers. Exporting traces enables end-to-end observability, so you can correlate API
traces with data from other systems to build a comprehensive view of your environment.

Configure distributed tracing in Local Mode using one of these methods:

- [Configuration YAML resource](#yaml-resource-config): Applies to all API instances.

- [Policy](#policy-config): Applies to one API instance and provides granular control.

## Before You Begin

To use the OpenTelemetry with Omni Gateway, you must be familiar with:

- Distributed tracing concepts, including traces and spans.

  If you’re new to distributed tracing and OpenTelemetry, we recommend starting with
  [What is OpenTelemetry](https://opentelemetry.io/docs/concepts/what-is-opentelemetry/) and
  [Understanding distributed tracing](https://opentelemetry.io/docs/concepts/observability-primer/#understanding-distributed-tracing).
  NOTE: Omni Gateway 1.14.5 and later versions don’t add the `x-envoy-decorator-operation` header to
  responses when tracing is enabled, because the header can expose the API instance name. To keep
  sending the header, set the `FLEX_ENVOY_HEADERS_ENABLED` environment variable to `true`. The
  header then carries the trace span name.

## Configure with a YAML Resource

Edit and apply a YAML configuration resource to configure distributed tracing for all API instances
in the gateway. Local Mode supports exporting traces to a gRPC or HTTP OpenTelemetry endpoint.

### Export Traces to a gRPC OpenTelemetry Endpoint

To configure OpenTelemetry tracing with a gRPC endpoint in Omni, apply this YAML configuration:

```yaml
apiVersion: gateway.mulesoft.com/v1beta1
kind: Configuration
metadata:
  name: tracing
  namespace: test-ns
spec:
  tracing:
    provider:
      type: opentelemetry
      properties:
        address: h2://splunk-otel-collector-agent.default.svc.cluster.local:4317
        serviceType: grpc
        serviceName: my-flex-name
        timeout: 10s
        resourceAttributes:
          any-key: any-value
    sampling:
      client: 100
      random: 100
      overall: 100
    labels:
      - name: c-env-tag
        type: environment
        keyName: FLEX_NAME
        defaultValue: DEFAULT_VAL
      - name: c-header-tag
        type: requestHeader
        keyName: :method
        defaultValue: DEFAULT_METHOD
      - name: c-literal-tag
        type: literal
        defaultValue: the-tag
```

### Export Traces to an HTTP OpenTelemetry Endpoint

To configure OpenTelemetry tracing with an HTTP endpoint, apply this YAML configuration:

```yaml
apiVersion: gateway.mulesoft.com/v1beta1
kind: Configuration
metadata:
  name: tracing
  namespace: test-ns
spec:
  tracing:
    provider:
      type: opentelemetry
      properties:
        address: http://opentelemetry:4318
        tracesUri: http://opentelemetry:4318/v1/traces
        serviceType: http
        serviceName: the-name
        timeout: 10s
        httpHeaders:
          auth: samething
        resourceAttributes:
          nay-key: nay-value
    sampling:
      client: 100
      random: 100
      overall: 100
    labels:
      - name: c-env-tag
        type: environment
        keyName: FLEX_NAME
        defaultValue: DEFAULT_VAL
      - name: c-header-tag
        type: requestHeader
        keyName: :method
        defaultValue: DEFAULT_METHOD
      - name: c-literal-tag
        type: literal
        defaultValue: the-tag
```

### Use Environment Variables in the Tracing Configuration

To use the same tracing configuration in every environment, reference environment variables in the
string values of the configuration resource. Omni Gateway replaces each reference with the value of
the variable in the gateway process. Values that change between environments, such as the collector
address, service name, and sampling percentages, then come from the container or host instead of the
YAML file.

Use the `${VARIABLE_NAME}` form. Omni Gateway also recognizes `$VARIABLE_NAME`, but only at the end
of a value.

This example takes the OpenTelemetry collector address, the service name, and the client sampling
percentage from environment variables:

```yaml
apiVersion: gateway.mulesoft.com/v1beta1
kind: Configuration
metadata:
  name: tracing
  namespace: test-ns
spec:
  tracing:
    provider:
      type: opentelemetry
      properties:
        address: ${OTEL_COLLECTOR_ADDRESS}
        serviceType: grpc
        serviceName: ${OTEL_SERVICE_NAME}
        timeout: 10s
    sampling:
      client: ${TRACING_SAMPLING_CLIENT}
      random: 100
      overall: 100
```

Set the variables when you start Omni Gateway, for example:

```ssh
docker run --rm \
-v "$(pwd)":/usr/local/share/mulesoft/flex-gateway/conf.d \
-p 8080:8080 \
-e OTEL_COLLECTOR_ADDRESS=h2://opentelemetry:4317 \
-e OTEL_SERVICE_NAME=omni-gateway-staging \
-e TRACING_SAMPLING_CLIENT=50 \
mulesoft/flex-gateway
```

With these values, Omni Gateway applies the configuration with `address: h2://opentelemetry:4317`,
`serviceName: omni-gateway-staging`, and `client: 50`.

Environment variable references follow these rules:

- A value can combine several references with other text, for example `${SCHEME}://${HOST}:${PORT}`.

- Numeric and boolean fields accept a reference if the variable contains a valid number or boolean.

- `$VARIABLE_NAME` is replaced only at the end of a value. For example, `$HOST:4317` isn’t replaced.
  Use `${HOST}:4317` instead.

- If a variable isn’t defined, the reference stays in the value as literal text and Omni Gateway
  doesn’t report an error. If the field expects a number or boolean, Omni Gateway rejects the
  resource.

- Default values, such as `${VARIABLE_NAME:-default}`, and escape characters aren’t supported.

- Variable names can contain letters, digits, and underscores. The `${VARIABLE_NAME}` form also
  accepts hyphens.

You can also reference environment variables in the policy configuration of a `PolicyBinding`
resource, including the [Tracing policy configuration](#policy-config). Omni Gateway converts each
replaced value to the type that the policy definition declares for the property.

## Configure Distributed Tracing for Specific APIs

To override the globally configured distributed tracing settings for specific APIs, apply the
Tracing policy. First enable and configure distributed tracing for the gateway, then apply this
policy to the APIs to instrument:

- [Tracing Policy](policies-included-tracing)
