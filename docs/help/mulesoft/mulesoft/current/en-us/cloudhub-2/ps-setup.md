---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 48816460c0125513b979ee5c604d88633dd2d192e3ba283f218ec03ee11a93f6
title: Extending Your Network to Anypoint Platform with Private Spaces
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/ps-setup.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/ps-setup
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ad41f484b08cb3a312fa0a7149260127157c084b6bc71e989c8ff6dc13cc1525
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
---
product: CloudHub 2.0
---

# Extending Your Network to Anypoint Platform with Private Spaces

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## Before You Begin

- [Assign permissions](https://docs.mulesoft.com/cloudhub-2/ps-assign-permissions).

- [Gather required setup information](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info).

## Workflow

1.  [Create the private space](https://docs.mulesoft.com/cloudhub-2/ps-create-configure).

2.  [Create the private network](https://docs.mulesoft.com/cloudhub-2/ps-create-configure#create-private-network).

    1.  [Test the private network by deploying an app](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-private-space).

    2.  [Configure internal DNS servers, if necessary](https://docs.mulesoft.com/cloudhub-2/ps-create-configure#resolve-private-domains).

3.  [Create a connection to an external network](https://docs.mulesoft.com/cloudhub-2/ps-create-configure#create-connection-to-external-network).

    - [Create a VPN connection](https://docs.mulesoft.com/cloudhub-2/ps-create-configure-vpn).

    - [Connect to a transit gateway](https://docs.mulesoft.com/cloudhub-2/ps-create-configure-tgw).

4.  [Customize the private space](https://docs.mulesoft.com/cloudhub-2/ps-configure):

    1.  [Configure domains and certificates (TLS context) for the private space](https://docs.mulesoft.com/cloudhub-2/ps-config-domains).

    2.  [Configure firewall rules to manage traffic to the private space](https://docs.mulesoft.com/cloudhub-2/ps-config-fw-rules).

    3.  [Associate environments and business groups with the private space](https://docs.mulesoft.com/cloudhub-2/ps-config-env).

    4.  [Configure advanced settings](https://docs.mulesoft.com/cloudhub-2/ps-config-advanced), including HTTP request handling and
        ingress load balancer log levels.

## See Also

- [Creating Private Spaces](https://docs.mulesoft.com/cloudhub-2/ps-create-configure)

- [Configuring Private Spaces](https://docs.mulesoft.com/cloudhub-2/ps-configure)
