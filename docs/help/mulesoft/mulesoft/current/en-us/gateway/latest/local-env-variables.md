---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8d6efa52ba61ef4bb1b15d3a0db22d60d3df6f2962b0324121c211b46571267f
title: Configure Omni Gateway Environment Variables in Local Mode
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/local-env-variables.md
canonical_url: https://docs.mulesoft.com/gateway/latest/local-env-variables
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0c3465b6256d5da1216e03d21fce3ce57f2a9df23beca6f74975485f1df790c6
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

# Configure Omni Gateway Environment Variables in Local Mode

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Omni Gateway provides these environment variables to configure your gateway:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Variable Name</th><th>Default Value</th><th>Description</th></tr></thead><tbody><tr><td><p>FLEX_CONNECTION_IDLE_TIMEOUT_SECONDS</p></td><td><p><code>60</code></p></td><td><p>Maximum number of seconds a connection can be idle before it times out. For more information, see <a href="https://docs.mulesoft.com/gateway/latest/local-timeout">Configuring Timeouts in Local Mode</a>.</p></td></tr><tr><td><p>FLEX_STREAM_IDLE_TIMEOUT_SECONDS</p></td><td><p><code>300</code></p></td><td><p>Maximum number of seconds a stream can remain idle without receiving any data in either the inbound (client to Omni Gateway) or outbound (Omni Gateway to upstream service) direction. For more information, see <a href="https://docs.mulesoft.com/gateway/latest/local-timeout">Configuring Timeouts in Local Mode</a>.</p></td></tr><tr><td><p>FLEX_UPSTREAM_CONNECTION_IDLE_TIMEOUT_SECONDS</p></td><td><p><code>60</code></p></td><td><p>Maximum number of seconds a stream between Omni Gateway and the upstream service can remain idle between requests. For more information, see <a href="https://docs.mulesoft.com/gateway/latest/local-timeout">Configuring Timeouts in Local Mode</a>.</p></td></tr><tr><td><p>FLEX_UPSTREAM_RESPONSE_TIMEOUT_SECONDS</p></td><td><p><code>15</code></p></td><td><p>Maximum number of seconds an Omni Gateway waits for a response from an upstream service. For more information, see <a href="https://docs.mulesoft.com/gateway/latest/local-timeout">Configuring Timeouts in Local Mode</a>.</p></td></tr><tr><td><p>FLEX_ENVOY_HEADERS_ENABLED</p></td><td><p><code>false</code></p></td><td><p>Allows (<code>true</code>) or removes (<code>false</code>) Envoy headers from requests. For more information, see <a href="https://docs.mulesoft.com/gateway/latest/review-prerequisites">Requirements and Limits for Omni Gateway</a>.</p></td></tr><tr><td><p>FLEX_REWRITE_HOST_HEADER</p></td><td><p><code>true</code></p></td><td><p>Rewrite HTTP Host header to match upstream.</p></td></tr><tr><td><p>FLEX_BASE_PATH_CANONICALIZER_ENABLED</p></td><td><p><code>true</code></p></td><td><p>Internally rewrites requests that exactly match a slashless API base path, such as <code>/api</code>, to the slash-terminated form (<code>/api/</code>), so that these requests reach the API instance. To disable this behavior, set this variable to <code>false</code>.</p></td></tr><tr><td><p>FLEX_REMOVE_SERVER_HEADER</p></td><td><p><code>false</code></p></td><td><p>Removes the <code>Server</code> HTTP response header from outbound responses when set to <code>true</code>. Set to <code>true</code> to reduce exposure of server implementation details for security or compliance purposes.</p></td></tr><tr><td><p>FLEX_HEADER_RAW_VALUE_ENABLE</p></td><td><p>`tru`e</p></td><td><p>Controls header encoding for external authorization. Set to <code>false</code> to send headers encoded in UTF-8. For more information, see <a href="https://docs.mulesoft.com/gateway/latest/policies-included-external-authorization">External Authorization Policy</a>.</p></td></tr><tr><td><p>FLEX_FORWARD_CLIENT_CERT_DETAILS</p></td><td><p><code>SANITIZE</code></p></td><td><p>Controls how the <code>x-forwarded-client-cert</code> (XFCC) HTTP header is handled. Supported values are <code>SANITIZE</code>, <code>FORWARD_ONLY</code>, <code>APPEND_FORWARD</code>, <code>SANITIZE_SET</code>, and <code>ALWAYS_FORWARD_ONLY</code>. For more information, see <a href="https://www.envoyproxy.io/docs/envoy/latest/api-v3/extensions/filters/network/http_connection_manager/v3/http_connection_manager.proto#envoy-v3-api-enum-extensions-filters-network-http-connection-manager-v3-httpconnectionmanager-forwardclientcertdetails">HTTP connection manager (proto)</a> in the Envoy documentation.</p></td></tr><tr><td><p>FLEX_DOWNSTREAM_CONNECTION_BUFFER_LIMIT_BYTES</p></td><td><p><code>1048576</code> (1 MB)</p></td><td><p>Maximum size, in bytes, of read and write buffers for new connections. For more information, see <a href="https://docs.mulesoft.com/gateway/latest/review-prerequisites">Requirements and Limits for Omni Gateway</a>.</p></td></tr><tr><td><p>FLEX_DATASOURCE_CONTROL_NODE_ENABLED</p></td><td><p><code>true</code></p></td><td><p>Enable configuration caching in Redis shared storage for Connected Mode replicas. This variable is enabled by default. To disable configuration caching, set this variable to <code>false</code>. For more information, see <a href="https://docs.mulesoft.com/gateway/latest/conn-replica-caching">Configuring Omni Gateway Configuration Caching in Connected Mode</a>.</p></td></tr><tr><td><p>FLEX_CONTROL_NODE_STORAGE_ENCRYPTION_ENABLED</p></td><td><p><code>true</code></p></td><td><p>Encrypts the configuration data that configuration caching stores. To disable encryption, set this variable to <code>false</code>. For more information, see <a href="https://docs.mulesoft.com/gateway/latest/conn-replica-caching#encryption">conn-replica-caching.adoc#encryption</a>.</p></td></tr><tr><td><p>FLEX_STORAGE_ENCRYPTION_KEY</p></td><td><p>N/A</p></td><td><p>A base64-encoded PEM private key that encrypts the configuration data that configuration caching stores. If not set, Omni Gateway derives the encryption key from the registration private key. For more information, see <a href="https://docs.mulesoft.com/gateway/latest/conn-replica-caching#encryption">conn-replica-caching.adoc#encryption</a>.</p></td></tr><tr><td><p>FLEX_SERVICE_ENVOY_DRAIN_TIME</p></td><td><p><code>25</code></p></td><td><p>Drain period in seconds during shutdown before Omni Gateway exits gracefully. For more information, see <a href="https://docs.mulesoft.com/gateway/latest/local-monitor">Monitoring in Local Mode</a>.</p></td></tr><tr><td><p>FLEX_SYNC_DEBOUNCE_TIME</p></td><td><p>"5s"</p></td><td><p>Specifies the amount of time to wait after detecting a configuration change before applying it. This prevents excessive reloading during rapid successive changes. The value must be a valid duration string, such as <code>"5s"</code> or <code>"500ms"</code>. For Kubernetes deployments, set this value with the <code>gateway.syncDebounceTime</code> Helm chart value. For more information, see <a href="#set-env-variables">Set Environment Variables for Your Deployment Target</a>.</p></td></tr><tr><td><p>FLEX_DNS_REFRESH_RATE</p></td><td><p><code>5s</code></p></td><td><p>Sets how often Omni Gateway refreshes DNS for upstream service clusters. The value is a duration string that is clamped between <code>5s</code> and <code>60s</code>. Values below the minimum or above the maximum are adjusted to the nearest bound.</p></td></tr><tr><td><p>FLEX_LOG_LEVEL</p></td><td><p><code>4</code> (INFO)</p></td><td><p>Sets the logging level for Omni Gateway. For the environment variable configuration of log level, you specify a number that corresponds to the log level. Supported values are NONE:`-1`, FATAL:`0`, ERROR:`1`, WARN:`2`, INFO:`4`, DEBUG:`8`, and TRACE:`16`.</p></td></tr><tr><td><p>FLEX_CONFIG</p></td><td><p>N/A</p></td><td><p>Provides Omni Gateway registration and configuration as a YAML-formatted string. The YAML content must be properly escaped to preserve special characters. Provide your registration and configuration as a string if deploying environments where file mounting isn’t practical, such as Amazon ECS or Azure Container Apps.</p></td></tr></tbody></table>

## Set Environment Variables for Your Deployment Target

How you set an environment variable depends on where Omni Gateway runs. The examples in this section
set the debounce time variables, but you can use the same approach for any variable in the previous
table.

Omni Gateway reads environment variables only when it starts. After you set a variable, restart Omni
Gateway to apply the change.

- [Set Environment Variables in a Docker Container](#set-env-variables-docker)

- [Set Environment Variables for a Linux Service](#set-env-variables-linux)

- [Set Environment Variables in Kubernetes](#set-env-variables-k8s)

### Set Environment Variables in a Docker Container

Pass each variable with the `-e` option in the `docker run` start command, for example:

```ssh
docker run --rm \
-v "$(pwd)":/usr/local/share/mulesoft/flex-gateway/conf.d \
-p 8080:8080 \
-e FLEX_SYNC_DEBOUNCE_TIME=10s \
mulesoft/flex-gateway
```

Podman uses the same `-e` option in the `podman run` start command.

If you use Docker Compose, add the variables to the `environment` section of the service, for
example:

```yaml
services:
  flex-gateway:
    image: mulesoft/flex-gateway
    environment:
      FLEX_SYNC_DEBOUNCE_TIME: "10s"
```

### Set Environment Variables for a Linux Service

When Omni Gateway runs as a Linux service, `systemd` sets its environment variables. Add the
variables in a drop-in file for the `flex-gateway` service:

1.  Create a drop-in file named `env.conf` in the `/etc/systemd/system/flex-gateway.service.d/`
    directory:

    ```ssh
    sudo mkdir -p /etc/systemd/system/flex-gateway.service.d
    sudo tee /etc/systemd/system/flex-gateway.service.d/env.conf > /dev/null <<'EOF'
    [Service]
    Environment=FLEX_SYNC_DEBOUNCE_TIME=10s
    EOF
    ```

    Don’t edit the `override.conf` file in the same directory. The Omni Gateway package installs and
    manages that file.

2.  Reload the `systemd` configuration and restart Omni Gateway:

    ```ssh
    sudo systemctl daemon-reload
    sudo systemctl restart flex-gateway
    ```

3.  Verify that the service includes the new variables:

    ```ssh
    systemctl show flex-gateway --property=Environment
    ```

### Set Environment Variables in Kubernetes

When you deploy Omni Gateway with the Helm chart, the chart sets the environment variables on the
Omni Gateway pod. Set the debounce times with these Helm chart values:

<table><colgroup><col> <col></colgroup><thead><tr><th>Helm Chart Value</th><th>Environment Variable</th></tr></thead><tbody><tr><td><p><code>gateway.syncDebounceTime</code></p></td><td><p><code>FLEX_SYNC_DEBOUNCE_TIME</code></p></td></tr></tbody></table>

Don’t use `extraEnvs` to override a variable that the Helm chart already configures through a chart
value. Set the Helm chart value directly instead.

To change the values on an existing deployment, run `helm upgrade` with the `--set` option, for
example:

```helm
helm -n gateway upgrade ingress \
--wait \
--reuse-values \
flex-gateway/flex-gateway \
--set gateway.syncDebounceTime=10s
```

Alternatively, add the values to a configuration file that you pass with the `-f` option:

```yaml
gateway:
  syncDebounceTime: "10s"
```

To set a variable that doesn’t have a Helm chart value, use `extraEnvs`, for example:

```yaml
extraEnvs:
  - name: FLEX_REMOVE_SERVER_HEADER
    value: "true"
```

For more information about updating Helm chart values, see
[Update Pod Settings for an Omni Gateway Deployment Through a Helm Chart](https://docs.mulesoft.com/gateway/latest/gateway-k8-change-helm-settings).

> [!NOTE] Omni Gateway reads `FLEX_*` environment variables only when it starts. To verify the
> values the gateway is running with, run `flexctl dump` and open `env/vars.json` in the extracted
> ZIP file. For more information, see [Troubleshooting with the CLI](https://docs.mulesoft.com/gateway/latest/troubleshoot-admin-api).
