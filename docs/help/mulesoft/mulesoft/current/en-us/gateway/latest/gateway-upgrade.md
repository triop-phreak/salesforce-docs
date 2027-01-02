---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fb89e15756b44f3d8afadf63aec413b8aa10f003bae48fad629c695178970119
title: Upgrade Self-Managed Omni Gateway
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/gateway-upgrade.md
canonical_url: https://docs.mulesoft.com/gateway/latest/gateway-upgrade
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2aa6650d0480f9c0d1ce10cbcce2ee7b731f5f61f60b240a0271e7a91aca831b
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

# Upgrade Self-Managed Omni Gateway

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can upgrade Omni Gateway as a Linux service, in a Docker container, or in a Kubernetes cluster.

<table><colgroup><col> <col> <col></colgroup><tbody><tr><td><div><div><p><span><a href="#linux"><img src="https://docs.mulesoft.com/gateway/latest/_images/install-linux-logo.png" alt="20%" width="20%"></a></span></p></div></div></td><td><div><div><p><span><a href="#docker"><img src="https://docs.mulesoft.com/gateway/latest/_images/install-docker-logo.png" alt="25%" width="25%"></a></span></p></div></div></td><td><div><div><p><span><a href="#kubernetes"><img src="https://docs.mulesoft.com/gateway/latest/_images/install-kubernetes-logo.png" alt="20%" width="20%"></a></span></p></div></div></td></tr><tr><td><div><div><p><a href="#linux">Upgrade as a Linux Service</a></p></div></div></td><td><div><div><p><a href="#docker">Upgrade in a Docker Container</a></p></div></div></td><td><div><div><p><a href="#kubernetes">Upgrade in a Kubernetes Cluster</a></p></div></div></td></tr></tbody></table>

## Configuration Caching (Control Node) Store Expiration After Upgrade

If you upgrade from a version earlier than 1.13.6, the main Redis store for configuration caching
(control node) retains its previous 14-day time to live (TTL). When the store expires, `custom.wasm`
can expire and WASM filter loading can fail.

To recreate the store without a TTL, clear the Redis data or reset the control node cache with the
`flexctl reset` command. See
[Resetting the Control Node Cache with the CLI](https://docs.mulesoft.com/gateway/latest/troubleshoot-reset-cache).

## Upgrade as a Linux Service

Omni Gateway is distributed as a standard package. Use the following steps to upgrade or downgrade
Omni Gateway to either a specific version or the latest version.

To upgrade or downgrade Omni Gateway as a Linux Service:

1.  Update the list of available packages:

    ```ssh
    sudo apt update
    ```

    To list the available versions, run:

    ```ssh
    apt list -a flex-gateway
    ```

2.  Update Omni Gateway:

    - To the latest version:

      ```ssh
      sudo apt --only-upgrade -y install flex-gateway
      ```

    - To a specific version:

      ```ssh
      sudo apt --only-upgrade -y install flex-gateway=<version>
      ```

    - To a downgrade version:

      ```ssh
      sudo apt --only-upgrade -y --allow-downgrades install flex-gateway=<version>
      ```

3.  Restart the services:

    ```ssh
    sudo systemctl restart flex-gateway
    ```

## Upgrade in a Docker Container

The docker containers are not updated, if a new version is needed then a new container with the new
image version should be created to replace the outdated one.

The new versions of the images will be available in
[mulesoft/flex-gateway](https://hub.docker.com/r/mulesoft/flex-gateway).

## Upgrade in a Kubernetes Cluster

1.  Update charts with the respective chart repositories:

    ```ssh
    helm repo up
    ```

2.  Upgrade the release to a new version of the Helm chart by executing the following command,
    replacing example information with your own:

    ```ssh
    helm upgrade -n <namespace> <release_name> flex-gateway/flex-gateway --wait --reuse-values
    ```
