---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ff310e8f700387c9f7001596d64a9b54b82831305f3e229991099ce103d4964f
title: Declarative Configuration Reference Guide
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/local-configuration-reference-guide.md
canonical_url: https://docs.mulesoft.com/gateway/latest/local-configuration-reference-guide
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e8017a9147d488cc519cc97b4c5d7564bceef1e63aea3c424a108757cdc235f4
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
---

# Declarative Configuration Reference Guide

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Omni Gateway running in Local Mode supports two configuration models:

- The resource-based model, common in Kubernetes, is ideal for granular definitions. Resources each
  contain one of the following values for configuration `kind`:

  - `ApiInstance`

  - `Service`

  - `PolicyBinding`

  - `Configuration`

- The inline model is ideal for concise definitions, but is less versatile (for example, automated
  policies can only be applied in resource-based definitions.)

  Inline definitions contain a single `ApiInstance` value for configuration `kind`, under which
  services and policies are both defined.

![Diagram of the structure of API instances, services, and policy binding](/mulesoft/current/en-us/gateway/latest/_images/gateway-configuration-models.png)

Refer to the [Examples](#examples) section for examples of both.

This reference guide describes the available resources that are applicable to either resource-based
configurations or inline configurations.

## API Instance

apiVersion: gateway.mulesoft.com/v1alpha1 kind: ApiInstance metadata: name: <api instance name>
namespace: # optional namespace name spec: address: <proxy address including port and path>
services: # optional map of upstream services <name>: address: <service address> routes: # optional
array of routes to service - config: # optional route configuration destinationPath:
<optional base path to upstream service> rules: # optional route rules policies: # optional array of
policies - policyRef: name: <name of the policy> namespace: <optional namespace of the policy>
config: # optional policy configuration rules: # optional policy rules

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required or Optional</th><th>Default Value</th><th>Description</th></tr></thead><tbody><tr><td><p><code>metadata.name</code></p></td><td><p>Required</p></td><td><p>N/A</p></td><td><p>The API instance identifier that is used as a target reference for other resources, such as policy bindings.</p></td></tr><tr><td><p><code>metadata.namespace</code></p></td><td><p>Optional</p></td><td><p><code>default</code></p></td><td></td></tr><tr><td><p><code>spec.address</code></p></td><td><p>Required</p></td><td><p>N/A</p></td><td><p>The proxy address URL, including protocol, host, port and optional path. If the base path is specified, it must be absent in any <code>rules.path</code> attribute. Supported format: <code>protocol://host:port/path</code>, where <code>path</code> is optional, and <code>protocol</code> is either <code>http</code> or <code>https</code>.</p></td></tr><tr><td><p><code>spec.services</code></p></td><td><p>Optional</p></td><td><p>Empty</p></td><td><p>A map of named services and their routes.</p></td></tr><tr><td><p><code>spec.services[name].address</code></p></td><td><p>Required</p></td><td><p>N/A</p></td><td><p>The service address (and port). Supported format: <code>protocol://host:port</code>, where <code>protocol</code> is either <code>http</code> or <code>https</code>.</p></td></tr><tr><td><p><code>spec.services[name].routes</code></p></td><td><p>Optional</p></td><td><p>Empty</p></td><td><p>An array of routes configured for this API instance towards the service. If left empty, a default route will be established to the service that will route all traffic.</p></td></tr><tr><td><p><code>spec.services[name].routes[#].config</code></p></td><td><p>Optional</p></td><td><p>Empty</p></td><td><p>The configuration for this route. If left empty, a default configuration will be applied with an empty <code>destinationPath</code>.</p></td></tr><tr><td><p><code>spec.services[name].routes[#].config.destinationPath</code></p></td><td><p>Optional</p></td><td><p>Empty</p></td><td><p>The path to prepend to forwarded requests to the upstream service. For example, if "destinationPath: /api/v1", requests to this API instance with a path like "/orders" will be routed upstream to "/api/v1/orders".</p></td></tr><tr><td><p><code>spec.services[name].routes[#].rules</code></p></td><td><p>Optional</p></td><td><p>Empty</p></td><td><p>An array of rules for this route. Refer to <a href="#policy-binding">spec.rules</a> in Policy Binding.</p></td></tr><tr><td><p><code>spec.policies</code></p></td><td><p>Optional</p></td><td><p>Empty</p></td><td><p>An array of policies to apply to this API Instance.</p></td></tr><tr><td><p><code>spec.policies[#].policyRef.name</code></p></td><td><p>Required</p></td><td><p>N/A</p></td><td><p>The policy name.</p></td></tr><tr><td><p><code>spec.policies[#].policyRef.namespace</code></p></td><td><p>Optional</p></td><td><p>The value of <code>metadata.namespace</code></p></td><td><p>The namespace where the policy is defined. For provided policies, the value of this field should be <code>default</code>.</p></td></tr><tr><td><p><code>spec.policies[#].config</code></p></td><td><p>Optional</p></td><td><p>Empty</p></td><td><p>The policy’s configuration. Refer to <a href="#policy-binding">spec.config</a> in Policy Binding. To use environment variables in <code>policies[#].config</code> fields, refer to <a href="#environment-variables">Environment Variables for Policy Bindings</a>.</p></td></tr><tr><td><p><code>spec.policies[#].rules</code></p></td><td><p>Optional</p></td><td><p>Empty</p></td><td><p>An array of rules for applying this policy to the API Instance. <a href="#policy-binding">spec.rules</a> in Policy Binding.</p></td></tr></tbody></table>

### API Instance Examples

The following resource specifies an `ApiInstance` with metadata that describes the instance
identifier. The `metadata.name` value is used as the target reference for other resources, such as
policy bindings. The `spec.services.routes.config.destinationPath` value prepends `/v1/apps` to the
specified paths under `rules`, acting in a similar manner as a base path.

apiVersion: gateway.mulesoft.com/v1alpha1 kind: ApiInstance metadata: name:
hello-flex-gateway-instance spec: address: http://0.0.0.0:8080 services: json: address:
https://<upstream address>:443/ routes: - rules: - path: /api(/users/.\*) - path:
/api(/comments/.\*) config: destinationPath: /v1/apps

#### Port Sharing

The following `ApiInstance` resources demonstrate API port sharing, with two distinct API instances
listening on port 8080.

\--- apiVersion: gateway.mulesoft.com/v1alpha1 kind: ApiInstance metadata: name: httpbin-example
spec: address: http://0.0.0.0:8080/api/httpbin/ services: upstream: address: https://<upstream address>:443
---

apiVersion: gateway.mulesoft.com/v1alpha1 kind: ApiInstance metadata: name: json-example spec:
address: http://0.0.0.0:8080/api/json/ services: upstream: address: https://<upstream address>:443

Both services listen on port 8080, for example:

curl http://localhost:8080/api/httpbin/get -v curl http://localhost:8080/api/json/users/1 -v

> [!NOTE] The base path of APIs sharing a port must not clash. For example, the following path
> combination is not allowed:
>
> http://0.0.0.0:8080/cats http://0.0.0.0:8080/cats/dogs

> [!NOTE] TLS applies to the port. Therefore, the same TLS policy applies to all API instances
> sharing the port.

## Policy Binding

apiVersion: gateway.mulesoft.com/v1alpha1 kind: PolicyBinding metadata: name: <policy binding name>
namespace: <namespace name> spec: targetRef: name: <name of api instance or upstream service>
namespace: <optional namespace of api instance or upstream service> policyRef: name: <policy name>
namespace: <optional policy namespace> config: # optional policy configuration order: # optional
policy read order rules: # optional policy rules

- path: <path regular expression> methods: <methods regular expression> host:
  <host regular expression> headers: <headers map> <header-name>: <header value regular expression>

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required or Optional</th><th>Default Value</th><th>Description</th></tr></thead><tbody><tr><td><p><code>metadata.name</code></p></td><td><p>Required</p></td><td><p>N/A</p></td><td><p>The identifier of the policy binding.</p></td></tr><tr><td><p><code>metadata.namespace</code></p></td><td><p>Optional</p></td><td><p><code>default</code></p></td><td></td></tr><tr><td><p><code>spec.targetRef.name</code></p></td><td><p>Required</p></td><td><p>N/A</p></td><td><p>The API instance or upstream service identifier to which the policy is bound.</p></td></tr><tr><td><p><code>spec.targetRef.namespace</code></p></td><td><p>Optional</p></td><td><p>The value of <code>metadata.namespace</code></p></td><td><p>The namespace where the target is defined.</p></td></tr><tr><td><p><code>spec.policyRef.name</code></p></td><td><p>Required</p></td><td><p>N/A</p></td><td><p>The policy name. See the list of available policies.</p></td></tr><tr><td><p><code>spec.policyRef.namespace</code></p></td><td><p>Optional</p></td><td><p>The value of <code>metadata.namespace</code></p></td><td><p>The namespace where the policy is defined. For provided policies, the value of this field should be <code>default</code>.</p></td></tr><tr><td><p><code>spec.config</code></p></td><td><p>Optional</p></td><td><p>Empty</p></td><td><p>The policy configuration. The content of this field depends on the specified policy. See the list of available policies. To use environment variables in <code>config</code> fields, refer to <a href="#environment-variables">Environment Variables for Policy Bindings</a>.</p></td></tr><tr><td><p><code>spec.order</code></p></td><td><p>Optional</p></td><td><p>50</p></td><td><p>The policy read order in the overall policy execution chain.</p></td></tr><tr><td><p><code>spec.rules</code></p></td><td><p>Optional</p></td><td><p>Empty</p></td><td><p>An array of rules that will determine if the policy applies to a given request. These rules are checked in an OR fashion. The first one to hold will enable applying the policy to the request. The attributes in each rule object apply in an AND fashion. If path and host are defined, both must match for that rule to hold true.</p></td></tr><tr><td><p><code>spec.rules[#].path</code></p></td><td><p>Optional</p></td><td><p><code>.*</code></p></td><td><p>A regular expression to match the request path.</p><p>Capture groups in this regular expression will be used to define path rewriting when routing the request upstream.</p><p>If "path: /api(/.*)", requests with the path /api/orders will be routed upstream as /orders.</p><p>Multiple capture groups can be specified, and the replacement will be the concatenation of all captured substrings.</p></td></tr><tr><td><p><code>spec.rules[#].host</code></p></td><td><p>Optional</p></td><td><p><code>.*</code></p></td><td><p>A regular expression to match the request host. Omni Gateway matches against the <code>X-Forwarded-Host</code> header. If the request doesn’t include <code>X-Forwarded-Host</code>, Omni Gateway sets it from the <code>Host</code> header. If the client sends <code>X-Forwarded-Host</code>, Omni Gateway matches that value instead of the <code>Host</code> header.</p></td></tr><tr><td><p><code>spec.rules[#].methods</code></p></td><td><p>Optional</p></td><td><p><code>.*</code></p></td><td><p>A regular expression to match the request method.</p></td></tr><tr><td><p><code>spec.rules[#].headers</code></p></td><td><p>Optional</p></td><td><p>Empty</p></td><td><p>A map of header names and value regular expressions that must be present in the request.</p><p>Each entry’s key is the expected header name and the value is a regular expression to match the header value.</p></td></tr></tbody></table>

### Policy Binding Examples

The following resource binds a `route` policy to the API instance, routing traffic specified by the
`rules` to the proxy address specified in the `Service` configuration snippet:

apiVersion: gateway.mulesoft.com/v1alpha1 kind: PolicyBinding metadata: name:
hello-flex-gateway-route namespace: e-commerce spec: targetRef: name: hello-flex-gateway-instance
policyRef: name: route namespace: default config: destinationRef: name: json namespace: e-commerce
rules:

- path: /api/json(/.\*)

The following resource binds a `http-basic-authentication-flex` policy to the API instance -
requiring requests to include the basic credentials defined in `config.username` and
`config.password`. The policy is given a read order value of `2`.

apiVersion: gateway.mulesoft.com/v1alpha1 kind: PolicyBinding metadata: name:
hello-flex-gateway-auth namespace: e-commerce spec: targetRef: name: hello-flex-gateway-instance
namespace: e-commerce policyRef: name: http-basic-authentication-flex namespace: default config:
username: chris password: admin order: 2

### Environment Variables for Policy Bindings

Both policy binding resources and inline policy bindings support environment variables in `config`
fields. The environment variables available are dependent on your environment.

To reference your environment variable, specify your environment variable prefixed by `$`, for
example:

\- policyRef: name: http-basic-authentication-flex config: username:
$USERNAME
    password: $PASSWORD

## Service

apiVersion: gateway.mulesoft.com/v1alpha1 kind: Service metadata: name: <service name> namespace:
<namespace name> spec: address: <service address including port>

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required or Optional</th><th>Default Value</th><th>Description</th></tr></thead><tbody><tr><td><p><code>metadata.name</code></p></td><td><p>Required</p></td><td><p>N/A</p></td><td><p>The service identifier.</p></td></tr><tr><td><p><code>metadata.namespace</code></p></td><td><p>Optional</p></td><td><p><code>default</code></p></td><td></td></tr><tr><td><p><code>spec.address</code></p></td><td><p>Required</p></td><td><p>N/A</p></td><td><p>The service address URL, including protocol, host and port. Supported format: <code>protocol://host:port</code>, where <code>protocol</code> is either <code>http</code> or <code>https</code>.</p></td></tr></tbody></table>

### Service Example

The following resource defines a `Service` with metadata that describes the service identifier. The
`metadata.namespace` value matches the namespace specified in the `ApiInstance` configuration. The
`spec.address` is the address of the API implementation:

apiVersion: gateway.mulesoft.com/v1alpha1 kind: Service metadata: name: json-example namespace:
e-commerce spec: address: https://<upstream address>:443/

## Configuration

Define a desired gateway state by creating a `Configuration` entity. `Configuration` entities
specify several runtime configuration aspects for Omni Gateway itself, such as [logging](#logging),
[shared storage](#shared-storage), and [default TLS contexts](#default-tls). The definition includes
the following:

apiVersion: gateway.mulesoft.com/v1alpha1 kind: Configuration metadata: name: <value> namespace:
<namespace name> spec: logging: # logging configuration sharedStorage: # shared storage
configuration defaultTLS: # default TLS configuration

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required or Optional</th><th>Default Value</th><th>Description</th></tr></thead><tbody><tr><td><p><code>metadata.name</code></p></td><td><p>Required</p></td><td><p>N/A</p></td><td><p>The Configuration entity.</p></td></tr><tr><td><p><code>metadata.namespace</code></p></td><td><p>Optional</p></td><td><p><code>default</code></p></td><td><p>The namespace value used to isolate Configuration entities.</p></td></tr><tr><td><p><code>spec</code></p></td><td><p>Required</p></td><td><p>N/A</p></td><td><p>The configuration object that defines gateway characteristics. Objects include: <code>logging</code>, <code>sharedStorage</code>, <code>defaultTLS</code>, <code>tls</code>.</p></td></tr></tbody></table>

### Logging

The `logging` object configures the delivery of runtime and access logs enabled via the message
logging policy. Logs are delivered to any supported Fluent Bit v5.1.3 output.

```yaml
apiVersion: gateway.mulesoft.com/v1alpha1
kind: Configuration
metadata:
  name: <value>
  namespace: <namespace name>
spec:
  logging:
    outputs:
      - name: <output-name>
        type: <output-type>
        parameters:
          <param-name>: <param-value>
    runtimeLogs:
      logLevel: <value>
      outputs: <value>
    accessLogs:
      outputs: <value>
```

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required or Optional</th><th>Default Value</th><th>Description</th></tr></thead><tbody><tr><td><p><code>logging.outputs[#].name</code></p></td><td><p>Required</p></td><td><p>N/A</p></td><td><p>The name of this output to later refer to in runtime and access logs configurations.</p></td></tr><tr><td><p><code>logging.outputs[#].type</code></p></td><td><p>Required</p></td><td><p>N/A</p></td><td><p>An output type supported by Fluent Bit. For Fluent Bit output types, see <a href="https://docs.fluentbit.io/manual">Fluent Bit documentation</a> for your Fluent Bit version.</p></td></tr><tr><td><p><code>logging.outputs[#].parameters</code></p></td><td><p>Required</p></td><td><p>N/A</p></td><td><p>A map of parameters for the specific Fluent Bit output type. For Fluent Bit output type parameters, see <a href="https://docs.fluentbit.io/manual">Fluent Bit documentation</a> for your Fluent Bit version.</p></td></tr><tr><td><p><code>logging.accessLogs.outputs</code></p></td><td><p>Optional</p></td><td><p>Empty</p></td><td><p>A list of output names to redirect access logs to.</p></td></tr><tr><td><p><code>logging.runtimeLogs.logLevel</code></p></td><td><p>Optional</p></td><td><p><code>info</code></p></td><td><p>A parameter specifying log detail. The supported <code>logLevel</code> types listed in decreasing verbosity are <code>debug</code>, <code>info</code>, <code>warn</code>, <code>error</code>, and <code>fatal</code>.</p></td></tr><tr><td><p><code>logging.runtimeLogs.outputs</code></p></td><td><p>Optional</p></td><td><p>Empty</p></td><td><p>A list of output names to redirect runtime logs to.</p></td></tr></tbody></table>

Leaving a value blank applies the default value to your configuration.

In addition to parameters above, Omni Gateway offers variables for logging output. When configured,
the variables render as one of their respective outputs in the logs:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Variable</th><th>Description</th><th>Outputs</th></tr></thead><tbody><tr><td><p><code>date</code></p></td><td><p>Date and time of the logged event</p></td><td><p>A specific time, for example, <code>17/11/2022-09:48:27AM</code></p></td></tr><tr><td><p><code>logger</code></p></td><td><p>Omni Gateway service where the logged event occurred</p></td><td><p><code>flex-gateway-agent</code>, <code>flex-gateway-envoy</code>, and <code>flex-gateway-fluent</code></p></td></tr><tr><td><p><code>level</code></p></td><td><p><code>Loglevel</code> of the logged event</p></td><td><p><code>debug</code>, <code>info</code>, <code>warn</code>, <code>error</code>, or <code>fatal</code></p></td></tr><tr><td><p><code>kind</code></p></td><td><p>Log type</p></td><td><p><code>runtimeLog</code> or <code>accessLog</code></p></td></tr></tbody></table>

#### Logging Example

apiVersion: gateway.mulesoft.com/v1alpha1 kind: Configuration metadata: name: logging spec: logging:
outputs: - name: log-to-file type: file parameters: path: /var/log file: log.txt format: template
template: | \[{date}\]\[{logger}\]\[{level}\]\[{kind}\] {message} runtimeLogs: logLevel: info
outputs: - log-to-file accessLogs: outputs: - log-to-file

### Shared Storage

The `sharedStorage` object configures the gateway for shared storage. Omni Gateway supports three
types of shared storage:

- **Distributed shared storage**: Enables multiple gateway replicas to share state across a
  distributed deployment. Data is lost when all replicas go down (scaled to zero replicas).

- **Redis shared storage**: Provides persistent storage when all replicas go down (scaled to zero
  replicas). Requires [Redis](https://redis.io/) (minimum version 4.0.0).

- **Local shared storage**: File-based implementation. Data is persisted to disk, so it is retained
  when Omni Gateway is stopped or restarted. This is the default when no `sharedStorage`
  configuration is provided.

> [!NOTE] In Omni Gateway 1.14.5 and later versions, disk and distributed shared storage don’t
> remove entries from stores configured without expiration (TTL `0`) after 14 days. Stores created
> in earlier versions keep the 14-day expiration. To apply this change to existing stores, remove
> the Omni Gateway container and start a new one.

Optionally, you can use Redis with Transport Layer Security (TLS) to protect sensitive data, prevent
unauthorized access, and maintain the reliability of your services.

#### Distributed Shared Storage

apiVersion: gateway.mulesoft.com/v1alpha1 kind: Configuration metadata: name: api-shared-storage
spec: sharedStorage: objectStore: url: <string> // REQUIRED

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required or Optional</th><th>Default Value</th><th>Description</th></tr></thead><tbody><tr><td><p><code>sharedStorage.objectStore.url</code></p></td><td><p>Required</p></td><td><p>N/A</p></td><td><p>The distributed shared storage URL in the format <code>distributed://&lt;bind-address&gt;:&lt;port&gt;?join=&lt;host1&gt;:&lt;port1&gt;,&lt;host2&gt;:&lt;port2&gt;,…​</code></p></td></tr></tbody></table>

#### Redis Shared Storage

apiVersion: gateway.mulesoft.com/v1alpha1 kind: Configuration metadata: name: shared-storage-redis
spec: sharedStorage: redis: address: <string> // REQUIRED username: <string> // OPTIONAL password:
<string> // OPTIONAL db: <string> // OPTIONAL timeoutMilliseconds: <number> // OPTIONAL maxRetries:
<number> // OPTIONAL tls: // OPTIONAL trustedCA: <string> // OPTIONAL certificate: // OPTIONAL
keyPassphrase <string> // OPTIONAL key: <string> // REQUIRED crt: <string> // REQUIRED alpn: <array>
// OPTIONAL skipValidation: <boolean> // OPTIONAL minversion: <string> // OPTIONAL maxversion:
<string> // OPTIONAL ciphers: <array> // OPTIONAL

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Parameter</th><th>Required or Optional</th><th>Default Value</th><th>Description</th></tr></thead><tbody><tr><td><p><code>sharedStorage.redis.address</code></p></td><td><p>Required</p></td><td><p>N/A</p></td><td><p>The Redis instance address in <code>host:port</code> format</p></td></tr><tr><td><p><code>sharedStorage.redis.username</code></p></td><td><p>Optional</p></td><td><p>Empty</p></td><td><p>The Redis user name</p></td></tr><tr><td><p><code>sharedStorage.redis.password</code></p></td><td><p>Optional</p></td><td><p>Empty</p></td><td><p>The Redis user password</p></td></tr><tr><td><p><code>sharedStorage.redis.db</code></p></td><td><p>Optional</p></td><td><p>0</p></td><td><p>The Redis database number to use</p></td></tr><tr><td><p><code>sharedStorage.redis.timeoutMilliseconds</code></p></td><td><p>Optional</p></td><td><p><code>2000</code></p></td><td><p>Maximum time, in milliseconds, that Omni Gateway waits for Redis to respond to an operation. To match the behavior before this field was available, set this value to <code>3000</code>.</p></td></tr><tr><td><p><code>sharedStorage.redis.maxRetries</code></p></td><td><p>Optional</p></td><td><p><code>1</code></p></td><td><p>Number of times Omni Gateway retries a failed Redis operation. To match the behavior before this field was available, set this value to <code>3</code>.</p></td></tr><tr><td><p><code>sharedStorage.redis.tls</code></p></td><td><p>Optional</p></td><td><p>Empty</p></td><td><p>The Redis TLS configuration</p></td></tr><tr><td><p><code>sharedStorage.redis.tls.trustedCA</code></p></td><td><p>Optional</p></td><td><p>N/A</p></td><td><p>Root certificate authority to use when verifying server certificates</p></td></tr><tr><td><p><code>sharedStorage.redis.tls.certificate</code></p></td><td><p>Optional</p></td><td><p>N/A</p></td><td><p>Client certificate to present to the server</p></td></tr><tr><td><p><code>sharedStorage.redis.tls.keyPassphrase</code></p></td><td><p>Optional</p></td><td><p><code>none</code></p></td><td><p>The certificate key passphrase. If specified, use the private key format that includes a DEK-Info header. If unspecified, the private key must not be encrypted.</p></td></tr><tr><td><p><code>sharedStorage.redis.tls.certificate.key</code></p></td><td><p>Required</p></td><td><p>N/A</p></td><td><p>The private key part of the certificate</p></td></tr><tr><td><p><code>sharedStorage.redis.tls.certificate.crt</code></p></td><td><p>Required</p></td><td><p>N/A</p></td><td><p>The public key part of the certificate</p></td></tr><tr><td><p><code>sharedStorage.redis.tls.skipValidation</code></p></td><td><p>Optional</p></td><td><p><code>false</code></p></td><td><p>If true, any certificate presented by the server is accepted.</p></td></tr><tr><td><p><code>sharedStorage.redis.tls.minversion</code></p></td><td><p>Optional</p></td><td><p><code>1.2</code></p></td><td><p>The minimum TLS version allowed</p></td></tr><tr><td><p><code>sharedStorage.redis.tls.maxversion</code></p></td><td><p>Optional</p></td><td><p><code>1.3</code></p></td><td><p>The maximum TLS version allowed</p></td></tr><tr><td><p><code>sharedStorage.redis.tls.alpn</code></p></td><td><p>Optional</p></td><td><p>Empty list</p></td><td><p>A prioritized list of supported application level protocols; for example, h2, http/1.1</p></td></tr><tr><td><p><code>sharedStorage.redis.tls.ciphers</code></p></td><td><p>Optional</p></td><td></td><td></td></tr></tbody></table>

> [!NOTE] Before Omni Gateway 1.12.13, 1.13.9, and 1.14.5, Omni Gateway uses a five-second connect
> timeout, a three-second read and write timeout, and three retries, and ignores the
> `timeoutMilliseconds` and `maxRetries` fields.

> [!NOTE] TLS/Redis supports the same ciphers as the [TLS policy](https://docs.mulesoft.com/gateway/latest/policies-included-tls), except the
> following:
>
> - TLS\_RSA\_WITH\_NULL\_SHA
>
> - TLS\_PSK\_WITH\_AES\_256\_CBC\_SHA
>
> - TLS\_ECDHE\_PSK\_WITH\_AES\_128\_CBC\_SHA
>
> - TLS\_ECDHE\_PSK\_WITH\_AES\_256\_CBC\_SHA
>
> - TLS\_ECDHE\_PSK\_WITH\_CHACHA20\_POLY1305\_SHA256

**Redis Shared Storage Example**

The Redis storage service is an implementation of a REST API object store that functions as a bridge
between the object store interface and a Redis backend.

```yaml
apiVersion: gateway.mulesoft.com/v1alpha1
kind: Configuration
metadata:
  name: shared-storage-redis
spec:
  sharedStorage:
    redis:
      address: redis.e-commerce.svc:6379
      username: ecomm-user
      password: ecomm-pwd-123
      DB: 7
```

**Redis with TLS Shared Storage Example**

Optionally, you can use Redis with TLS to protect data and ensure secure communication.

```yaml
apiVersion: gateway.mulesoft.com/v1alpha1
kind: Configuration
metadata:
  name: shared-storage-redis
spec:
  sharedStorage:
    redis:
      address: internal.redis.com:6379
      tls:
        skipValidation: false
        minVersion: "1.2"
        maxVersion: "1.3"
        alpn:
          - h2
          - http/1.1
        ciphers:
          - TLS_AES_128_GCM_SHA256
          - TLS_AES_256_GCM_SHA384
          - TLS_CHACHA20_POLY1305_SHA256
          - TLS_RSA_WITH_3DES_EDE_CBC_SHA
          - TLS_RSA_WITH_AES_128_CBC_SHA
          - TLS_RSA_WITH_AES_256_CBC_SHA
          - TLS_RSA_WITH_AES_128_CBC_SHA256
          - TLS_RSA_WITH_AES_128_GCM_SHA256
          - TLS_RSA_WITH_AES_256_GCM_SHA384
          - TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA
          - TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA
          - TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA
          - TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA
          - TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256
          - TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256
          - TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384
          - TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384
          - TLS_ECDHE_RSA_WITH_CHACHA20_POLY1305_SHA256
          - TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256
        trustedCA: |
          -----BEGIN CERTIFICATE-----
          ...
          -----END CERTIFICATE-----

        certificate:
          keyPassphrase: "****"
          key: |
            -----BEGIN RSA PRIVATE KEY-----
            ...
            -----END RSA PRIVATE KEY-----

          crt: |
            -----BEGIN CERTIFICATE-----
            ...
            -----END CERTIFICATE-----
```

**Distributed Shared Storage Example**

Distributed shared storage enables multiple gateway replicas to share state across a distributed
deployment.

```yaml
apiVersion: gateway.mulesoft.com/v1alpha1
kind: Configuration
metadata:
  name: api-shared-storage
spec:
  sharedStorage:
    objectStore:
      url: distributed://0.0.0.0:30001?join=flex.hostname.com:30001
```

> [!NOTE] You can specify multiple host names in the `join` parameter by separating them with
> commas. For example:
> `distributed://0.0.0.0:30001?join=node1.example.com:30001,node2.example.com:30001,192.168.1.10:30001`.
> The hostname must resolve to the IPs of the Omni Gateway replicas. Firewall rules must allow Omni
> Gateway replicas to create connections between each other on port 30001.

**Local Shared Storage Example**

The local storage service is an implementation of a REST API object store that saves data to disk.
Data is persisted, so it is retained when Omni Gateway is stopped or restarted. Local shared storage
is the default when no `sharedStorage` configuration is provided.

```yaml
apiVersion: gateway.mulesoft.com/v1alpha1
kind: Configuration
metadata:
  name: rtm-config
  namespace: sales
spec:
  sharedStorage:
    local:
      enabled: true
```

### Default TLS

Use `defaultTLS` to configure default inbound and outbound TLS contexts. A default inbound TLS
context applies to every HTTPS API instance that doesn’t have its own inbound TLS context. A default
outbound TLS context applies to every HTTPS upstream service that doesn’t have its own outbound TLS
context, and to outgoing policy requests.

apiVersion: gateway.mulesoft.com/v1alpha1 kind: Configuration metadata: name: default-tls spec:
defaultTLS: inbound: # default inbound TLS context outbound: # default outbound TLS context

For parameters and examples, see
[Configuring TLS Context for Omni Gateway in Local Mode](https://docs.mulesoft.com/gateway/latest/local-tls-config#default-tls) or
[Configuring TLS Context for Omni Gateway in Connected Mode](https://docs.mulesoft.com/gateway/latest/conn-tls-config#default-tls-config-file).

## Examples

### Inline Configuration Example

apiVersion: gateway.mulesoft.com/v1alpha1 kind: ApiInstance metadata: name: api-example spec:
address: http://0.0.0.0:8080 services: api-example: address: https://<your url>:443/ routes: -
rules: - path: /api(/users/.\*) - path: /api(/comments/.\*) config: destinationPath: /v1/apps
policies: - policyRef: name: http-basic-authentication-flex config: username: chris password: admin

### Resource-Based Configuration Example

\--- apiVersion: gateway.mulesoft.com/v1alpha1 kind: ApiInstance metadata: name: ingress-http spec:
address: http://0.0.0.0:8080
---

apiVersion: gateway.mulesoft.com/v1alpha1 kind: Service metadata: name: json spec: address: https://<your url>:443/
---

apiVersion: gateway.mulesoft.com/v1alpha1 kind: PolicyBinding metadata: name: ingress-http-route
spec: targetRef: name: ingress-http policyRef: name: route config: destinationRef: name: json rules:

- path: /api(/users/.\*)
- path: /api(/comments/.\*)

---

apiVersion: gateway.mulesoft.com/v1alpha1 kind: PolicyBinding metadata: name:
ingress-http-authentication spec: targetRef: name: ingress-http policyRef: name:
http-basic-authentication-flex config: username: chris password: admin
