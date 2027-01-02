---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 95a94ff0fc73bd76cfdfbd8ca90bf0c509a911fae20216c92dc2dfc5823b3433
title: Upgrade Self-Managed Flex Gateway
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.9/flex-gateway-upgrade.md
canonical_url: https://docs.mulesoft.com/gateway/1.9/flex-gateway-upgrade
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e8fb5d25aff64813b09385c1b494ce25814dd29c89c6e800d79ae242ec9651a9
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.9"
latest: false
---
---
product: Omni Gateway
version: 1.9
---

# Upgrade Self-Managed Flex Gateway

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can upgrade Flex Gateway as a Linux service, in a Docker container, or in a Kubernetes cluster.

<table><colgroup><col> <col> <col></colgroup><tbody><tr><td><div><div><p><span><a href="#linux"><img src="https://docs.mulesoft.com/gateway/1.9/_images/install-linux-logo.png" alt="20%" width="20%"></a></span></p></div></div></td><td><div><div><p><span><a href="#docker"><img src="https://docs.mulesoft.com/gateway/1.9/_images/install-docker-logo.png" alt="25%" width="25%"></a></span></p></div></div></td><td><div><div><p><span><a href="#kubernetes"><img src="https://docs.mulesoft.com/gateway/1.9/_images/install-kubernetes-logo.png" alt="20%" width="20%"></a></span></p></div></div></td></tr><tr><td><div><div><p><a href="#linux">Upgrade as a Linux Service</a></p></div></div></td><td><div><div><p><a href="#docker">Upgrade in a Docker Container</a></p></div></div></td><td><div><div><p><a href="#kubernetes">Upgrade in a Kubernetes Cluster</a></p></div></div></td></tr></tbody></table>

## Upgrade as a Linux Service

Flex Gateway is distributed as a standard package. Use the following steps to upgrade or downgrade
Flex Gateway to either a specific version or the latest version.

To upgrade or downgrade Flex Gateway as a Linux Service:

1.  Update the list of available packages:

    ```ssh
    sudo apt update
    ```

    To list the available versions, run:

    ```ssh
    apt list -a flex-gateway
    ```

2.  Update Flex Gateway:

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
    helm upgrade -n <namespace> <release_name> flex-gateway/flex-gateway --wait
    ```
