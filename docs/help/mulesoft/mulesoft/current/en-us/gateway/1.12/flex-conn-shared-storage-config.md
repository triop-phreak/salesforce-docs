---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 533dec2d4332ff94554ee3834a33ab706c89bc1b579cb98a50451b84f1f5c2b3
title: Configuring Shared Storage for Flex Gateway in Connected Mode
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.12/flex-conn-shared-storage-config.md
canonical_url: https://docs.mulesoft.com/gateway/1.12/flex-conn-shared-storage-config
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ce4bb6e9f98fc98b488941e6f543f9b9ab1a21d42321e38943ace15bb59ab32b
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.12"
latest: false
---
---
product: Omni Gateway
version: 1.12
---

# Configuring Shared Storage for Flex Gateway in Connected Mode

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

> [!NOTE] Where possible, we changed noninclusive terms to align with our company value of Equality.
> We maintained certain terms to avoid any effect on customer implementations.

Enable shared storage for distributed caching, gateway configuration caching (Connected Mode), and
rate limiting policies. Redis also provides extra memory for caching.

Production workflows should use [Redis](https://redis.io/). If Redis is not defined, shared storage
services at port 4000 are still available but use an in-memory implementation. You must configure
Redis for distributed policies to share data. All other policies use replica memory for storage.

You configure shared storage via a custom YAML file.

The following steps demonstrate Redis-based storage support for Flex Gateway running in a Docker
container, as a Linux Service, or as a Kubernetes cluster.

To configure Redis Sentinel or a TLS connection to your Redis shared storage, refer to:

- [Configure Redis Sentinel](#redis-sentinel)

- [Configure TLS for Redis-Based Shared Storage](#redis-tls)

<table><colgroup><col> <col> <col></colgroup><tbody><tr><td><div><div><p><span><a href="#linux"><img src="https://docs.mulesoft.com/gateway/1.12/_images/install-linux-logo.png" alt="20%" width="20%"></a></span></p></div></div></td><td><div><div><p><span><a href="#docker"><img src="https://docs.mulesoft.com/gateway/1.12/_images/install-docker-logo.png" alt="25%" width="25%"></a></span></p></div></div></td><td><div><div><p><span><a href="#kubernetes"><img src="https://docs.mulesoft.com/gateway/1.12/_images/install-kubernetes-logo.png" alt="20%" width="20%"></a></span></p></div></div></td></tr><tr><td><div><div><p><a href="#linux">Configure Shared Storage for Flex Gateway as a Linux Service</a></p></div></div></td><td><div><div><p><a href="#docker">Configure Shared Storage for Flex Gateway in a Docker Container</a></p></div></div></td><td><div><div><p><a href="#kubernetes">Configure Shared Storage for Flex Gateway in a Kubernetes Cluster</a></p></div></div></td></tr></tbody></table>

## Before You Begin

Before configuring shared storage for Flex Gateway, complete the following tasks:

1.  [Download Flex Gateway](https://docs.mulesoft.com/gateway/1.12/flex-install)

2.  [Register and Run Flex Gateway](https://docs.mulesoft.com/gateway/1.12/flex-conn-reg-run)

## Configure Shared Storage for Flex Gateway as a Linux Service

1.  Create a folder in the `/etc/mulesoft/flex-gateway/conf.d` directory and name it `custom`:

    ```ssh
    sudo mkdir /etc/mulesoft/flex-gateway/conf.d/custom
    ```

2.  Create a YAML configuration file in the `custom` folder:

    ```ssh
    sudo touch /etc/mulesoft/flex-gateway/conf.d/custom/shared-storage-config.yaml
    ```

3.  Update the file with your Redis storage configuration details. For example:

    ```ssh
    sudo vi /etc/mulesoft/flex-gateway/conf.d/custom/shared-storage-config.yaml
    ```

    Sample configuration for adding Redis-based shared storage:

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

## Configure Shared Storage for Flex Gateway in a Docker Container

> [!NOTE] If you have already added a volume for a folder with your Flex Gateway configuration
> files, skip to the last step.

1.  Stop your Flex Gateway and any replicas.

2.  Create a folder named `app` in the directory with your Flex Gateway configuration files.

3.  Restart your Flex Gateway with an additional volume for the new `app` directory:

    ```ssh
    docker run --rm \
    -v "$(pwd)":/usr/local/share/mulesoft/flex-gateway/conf.d \
    -p 8080:8080 \
    mulesoft/flex-gateway
    ```

    > [!NOTE] Specify an optional name you want to assign to your Flex Replica by including the
    > following: `-e FLEX_NAME=<name-for-flex-replica> \`.

4.  Create and save a YAML configuration file in your `app` folder with your shared storage details.

    Sample configuration for adding Redis-based shared storage:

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

## Configure Shared Storage for Flex Gateway in a Kubernetes Cluster

To configure shared storage for Flex Gateway, create a new resource using a YAML configuration file
with your storage details.

Sample configuration for adding Redis-based shared storage:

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

## Configure Redis Sentinel

Redis Sentinel provides high availability for Redis shared storage. For more information about Redis
Sentinel, refer to
[Redi Sentinel](https://redis.io/docs/latest/operate/oss_and_stack/management/sentinel/).

Configure Redis Sentinel using the steps described in the previous sections.

Sample configuration for adding Redis Sentinel:

```yaml
apiVersion: gateway.mulesoft.com/v1alpha1
kind: Configuration
metadata:
  name: shared-storage
  namespace: test-ns
spec:
  sharedStorage:
    redis:
      username: "user"
      password: "pass"
      sentinel:
        addresses:
          - internal.redis.com:6379
        masterName: "name"
        password: "pass"
      db: 0
```

## Configure TLS for Redis-Based Shared Storage

Use TLS with Redis to ensure data security between Flex Gateway and the Redis instance. Configuring
TLS enables you to protect sensitive data, prevent unauthorized access, and maintain the reliability
of your services. Additionally, configuring TLS helps organizations meet compliance requirements and
build trust with users.

TLS works with both Redis and Redis Sentinel.

Configure TLS for Redis-based shared storage using the steps described in the previous sections.

Sample configuration for adding Redis-based shared storage with TLS:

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
        minVersion: "1.1"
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

For information about configuration parameters, see the
[Declarative Configuration Reference (Shared Storage)](https://docs.mulesoft.com/gateway/1.12/flex-local-configuration-reference-guide#shared-storage).

## See Also

- [Configuring Shared Storage for Flex Gateway in Local Mode](https://docs.mulesoft.com/gateway/1.12/flex-local-shared-storage-config)

- [Declarative Configuration Reference Guide](https://docs.mulesoft.com/gateway/1.12/flex-local-configuration-reference-guide#shared-storage)
