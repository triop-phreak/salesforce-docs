---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6083e93d3129c8a791c13dc77bb5004c4858675f14ac2024fdb2103fd6d9437c
title: CloudHub Networking Guide
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub/cloudhub-networking-guide.md
canonical_url: https://docs.mulesoft.com/cloudhub/cloudhub-networking-guide
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b925b97030d550d4a37f33caf4c37f177a94b8a3ff5c7c17e7f27e7a129c19d6
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
---
product: CloudHub
---

# CloudHub Networking Guide

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This guide is for cloud deployments using the cloud-based version of Runtime Manager. See
[Deployment Options](https://docs.mulesoft.com/runtime-manager/deployment-strategies) for information about different
deployment scenarios.

## Overview

CloudHub provides a variety of tools to architect your integrations and APIs so they are
maintainable, secure, and scalable. This guide covers the basic network architecture, DNS, and
firewall rules.

![CloudHub Network Overview](/mulesoft/current/en-us/cloudhub/_images/ch-networking-guide.png)

Figure 1. The image shows the CloudHub components: Load Balancer, Virtual Private Cloud, and the DNS
records of the Mule workers.

See the sections below for information about load balancing and DNS records. For information about
VPC, see [Virtual Private Cloud](https://docs.mulesoft.com/cloudhub/virtual-private-cloud).

## Load Balancing

CloudHub provides a load balancing service for all integrations. You can use the default load
balancing service or obtain a [dedicated load balancer](https://docs.mulesoft.com/cloudhub/cloudhub-dedicated-load-balancer). For TLS
version requirements and JVM TLS configuration when using the shared load balancer, see
[Shared Load Balancers](https://docs.mulesoft.com/cloudhub/dedicated-load-balancer-tutorial#shared-load-balancers).

The CloudHub load balancing service does round robin load distribution across workers, which allows
workers to scale linearly as they receive more requests. The load balancing service also provides
transparent switchover when an application is upgraded. See
[Manage Applications on CloudHub](https://docs.mulesoft.com/cloudhub/managing-applications-on-cloudhub).

Each application deployed on CloudHub has a `CNAME` record that refers to the load balancer, for
example `myapp.region.cloudhub.io`. Mule apps deployed in CloudHub must listen on host `0.0.0.0` and
to either the HTTP port (`8081`) or to the HTTPS port (`8082`).

The following ports are assigned on the Mule worker:

- `http.port` is set to `8081`

- `https.port` is set to `8082`

The load balancer then forwards requests to the assigned ports on the Mule worker. Forwarded traffic
still uses HTTP and HTTPS protocols, which means it can’t listen for HTTPS on `${http.port}` or
plain HTTP on `${https.port}`.  
You must reference these ports using the reserved properties `${http.port}` and `${https.port}`
respectively. CloudHub services can then dynamically allocate a port at deployment time.

Here is an example of a Mule configuration that exposes an HTTPS endpoint:

```xml
<http:listener-config name="HTTP_Listener_Configuration" protocol="HTTPS" host="0.0.0.0" port="${https.port}" doc:name="HTTP Listener Configuration" >
		<tls:context name="TLS_Context_Custom_Keystore" doc:name="TLS Context">
			<tls:key-store type="jks" path="server.jks" keyPassword="keypassword" password="storepassword" alias="cloudhubworker" />
		</tls:context>
</http:listener-config>
```

> [!IMPORTANT] On the Mule worker, the CloudHub load balancer automatically proxies the `http.port`
> `:80` to port `:8081` for HTTP and the `https.port` `:443` to `:8082` for HTTPS.  
> If other values for `http.port` and `https.port` are specified in the `mule-app.properties` file,
> these are overwritten at deployment time.

> [!NOTE] For each request a client makes through CloudHub’s load balancer
> (`myapp.region.cloudhub.io`), the load balancer maintains two connections. One connection ​is
> from​ the client and one is to your worker. For each connection, the load balancer manages an idle
> timeout of 300 seconds that is triggered when no data is sent over ​either​ connection. If no data
> is sent or received during this time period, the load balancer closes ​both connections.
>
> For connections that take longer than 300 seconds to process from either side, consider handling
> the processing asynchronously.

## DNS Records

The following DNS records for your applications are exposed when they are deployed to CloudHub:

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p><strong>myapp.region.cloudhub.io</strong></p></div></div></td><td><div><div><p>Load balancer. Ports 80 and 443 forward to <code>${http.port}</code> and <code>${https.port}</code> respectively.</p></div></div></td></tr><tr><td><div><div><p><strong>mule-worker-myapp.region.cloudhub.io</strong></p></div></div></td><td><div><div><p>The external IP address of the Mule workers. Public HTTP services are exposed on: <code>${http.port}</code> and <code>${https.port}</code></p></div></div></td></tr><tr><td><div><div><p><strong>mule-worker-internal-myapp.region.cloudhub.io</strong></p></div></div></td><td><div><div><p>The internal IP address of the Mule workers. The IP addresses for this DNS record are accessible only within a customer’s private <a href="https://docs.mulesoft.com/cloudhub/virtual-private-cloud">Anypoint VPC</a>. <strong>These IP addresses are not accessible for workers running in the MuleSoft shared VPC.</strong> Internal HTTP services are exposed on: <code>${http.private.port}</code> and <code>${https.private.port}</code>. The default assigned ports are 8091 and 8092 respectively, and cannot be changed.</p></div></div></td></tr></tbody></table>

In certain situations, you may want to know an application’s internal IP addresses, for example:

- When communicating with the worker directly within the customer’s
  [Anypoint VPC](https://docs.mulesoft.com/cloudhub/virtual-private-cloud) without sending data over the public internet

- When setting up your own load balancer

You can access these IP addresses through the `mule-worker-internal-myapp.region.cloudhub.io` record
from within the Anypoint VPC. If you access the workers directly, any load distribution benefits
from the CloudHub load balancing layer are lost.

## IP Ranges and Static IPs

CloudHub IP addresses are chosen from the Salesforce EC2 IP pool or the Amazon EC2 IP pool,
depending on availability. For a list of AWS ranges, see
[Amazon AWS IP Address Ranges API](https://docs.aws.amazon.com/vpc/latest/userguide/aws-ip-ranges.html).
The download link on that page retrieves a dynamically generated JSON representation of all ranges
that include the region.

This table summarizes the Salesforce IP pool ranges available for your application in each region:

<table><colgroup><col> <col></colgroup><thead><tr><th>AWS Region</th><th>CIDR</th></tr></thead><tbody><tr><td><div><div><p>ca-central-1</p></div></div></td><td><div><div><p><code>149.60.32.0/21</code>, <code>149.60.40.0/21</code>, <code>149.60.48.0/21</code>, <code>149.60.56.0/21</code></p></div></div></td></tr><tr><td><div><div><p>us-west-1</p></div></div></td><td><div><div><p><code>149.60.64.0/20</code>, <code>149.60.80.0/20</code>, <code>149.60.96.0/20</code>, <code>31.67.56.0/23</code></p></div></div></td></tr><tr><td><div><div><p>us-west-2</p></div></div></td><td><div><div><p><code>149.60.128.0/18</code>, <code>149.60.192.0/19</code>, <code>149.60.112.0/20</code>, <code>149.60.4.0/22</code>, <code>149.60.1.0/24</code>, <code>31.67.52.0/23</code>, <code>31.67.54.0/24</code></p></div></div></td></tr><tr><td><div><div><p>us-east-2</p></div></div></td><td><div><div><p><code>157.232.0.0/18</code>, <code>157.232.64.0/18</code>, <code>149.60.224.0/19</code>, <code>149.60.12.0/22</code>, <code>149.60.8.0/23</code>, <code>149.60.11.0/24</code>, <code>31.67.48.0/22</code>, <code>31.67.47.0/24</code></p></div></div></td></tr><tr><td><div><div><p>us-east-1</p></div></div></td><td><div><div><p><code>157.232.128.0/18</code>, <code>157.232.192.0/18</code>, <code>170.139.0.0/18</code>, <code>170.139.64.0/18</code>, <code>170.139.128.0/18</code>, <code>170.139.192.0/19</code>, <code>170.139.224.0/20</code>, <code>149.60.24.0/21</code>, <code>31.67.0.0/19</code>, <code>31.67.32.0/21</code>, <code>31.67.40.0/22</code>, <code>31.67.44.0/23</code>, <code>31.67.46.0/24</code></p></div></div></td></tr><tr><td><div><div><p>ap-northeast-1</p></div></div></td><td><div><div><p><code>31.69.224.0/20</code>, <code>31.69.240.0/21</code>, <code>31.69.27.0/24</code>, <code>31.69.30.0/23</code></p></div></div></td></tr><tr><td><div><div><p>ap-southeast-1</p></div></div></td><td><div><div><p><code>31.69.0.0/20</code>, <code>31.69.16.0/21</code>, <code>31.69.24.0/23</code>, <code>31.69.26.0/24</code>, <code>31.69.248.0/23</code></p></div></div></td></tr><tr><td><div><div><p>ap-southeast-2</p></div></div></td><td><div><div><p><code>31.69.64.0/18</code>, <code>31.69.32.0/19</code>, <code>31.69.28.0/23</code>, <code>31.69.250.0/23</code>, <code>31.69.252.0/24</code></p></div></div></td></tr><tr><td><div><div><p>eu-central-1</p></div></div></td><td><div><div><p><code>31.68.192.0/18</code>, <code>31.69.128.0/18</code>, <code>31.68.86.0/23</code></p></div></div></td></tr><tr><td><div><div><p>eu-central-1 (EU Control Plane)</p></div></div></td><td><div><div><p><code>31.68.96.0/19</code>, <code>31.69.192.0/19</code>, <code>31.68.88.0/21</code>, <code>31.68.85.0/24</code>, <code>31.68.18.0/24</code>, <code>31.68.17.0/24</code>, <code>31.67.55.0/24</code>, <code>31.67.58.0/23</code>, <code>31.67.128.0/21</code>, <code>31.67.80.0/20</code>, <code>31.67.96.0/19</code></p></div></div></td></tr><tr><td><div><div><p>eu-west-1</p></div></div></td><td><div><div><p><code>31.68.128.0/18</code>, <code>31.68.24.0/21</code>, <code>31.68.80.0/22</code>, <code>31.68.84.0/24</code></p></div></div></td></tr><tr><td><div><div><p>eu-west-1 (EU Control Plane)</p></div></div></td><td><div><div><p><code>31.68.0.0/20</code>, <code>31.68.16.0/24</code></p></div></div></td></tr><tr><td><div><div><p>eu-west-2</p></div></div></td><td><div><div><p><code>31.68.32.0/19</code>, <code>31.68.64.0/20</code>, <code>31.68.20.0/22</code>, <code>31.68.19.0/24</code></p></div></div></td></tr><tr><td><div><div><p>sa-east-1</p></div></div></td><td><div><div><p><code>31.67.64.0/20</code>, <code>31.67.60.0/22</code></p></div></div></td></tr><tr><td><div><div><p>us-gov-west-1</p></div></div></td><td><div><div><p><code>31.66.160.0/19</code>, <code>31.66.144.0/20</code></p></div></div></td></tr></tbody></table>

> [!NOTE] This information is subject to change. Check back regularly for new regions, IP ranges,
> and a download link for Salesforce IP ranges.

For business or compliance requirements involving IP allowlisting, use static IPs in CloudHub.
Otherwise, refer to this page for the latest IP ranges and ensure your security team updates
allowlists in advance of any infrastructure changes.

CloudHub supports allocating a static IP for applications so that they can be allowlisted for other
services. To enable a static IP for your application, go to the **Static IPs** tab in the
application settings page on the Runtime Manager UI, then enable the **Use Static IP** checkbox. By
default, you are allocated a number of static IPs equal to twice the number of Production vCores in
your subscription. To increase this limit, contact [Salesforce Help](https://help.salesforce.com).

After a static IP has been allocated for your application, the IP address is visible in the **Static
IPs** tab in the application settings. For more information about static IPs, see
[Static IPs Tab Settings](https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub#static-ips-tab-settings).

> [!NOTE] Static IP addresses are not supported for private IP addresses inside an Anypoint VPC.

Sometimes firewalls or infrastructure settings don’t let Mule runtime engines reach the Runtime
Manager’s public services. This might be an issue when registering a Mule, or when starting it and
registering it to work with Runtime Manager.

If you need to allow the IP addresses for the communication between the
[Runtime Manager Agent](https://docs.mulesoft.com/runtime-manager/runtime-manager-agent) and the Runtime Manager console,
see [Ports, IP Addresses, and Hostnames to Allow](https://docs.mulesoft.com/runtime-manager/rtm-agent-allowlists).

> [!NOTE] You can assign Static IP to applications with multiple workers. However, it is not
> possible to pre-allocate static IPs for multiple workers. In case of multiple workers, IP
> addresses are automatically allocated.

## Regional Services

Depending on what region you deploy your application in, the DNS record and the load balancer for
your integration may change. The following table summarizes what DNS records are available for your
application in each region:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Region Name</th><th>Region</th><th>Example DNS Record</th></tr></thead><tbody><tr><th colspan="3"><p>US Control Plane Regions</p></th></tr><tr><td><div><div><p>US East (N. Virginia)</p></div></div></td><td><div><div><p>us-e1</p></div></div></td><td><div><div><p><code>myapp.us-e1.cloudhub.io</code></p></div></div></td></tr><tr><td><div><div><p>US East (Ohio)</p></div></div></td><td><div><div><p>us-e2</p></div></div></td><td><div><div><p><code>myapp.us-e2.cloudhub.io</code></p></div></div></td></tr><tr><td><div><div><p>US West (N. California)</p></div></div></td><td><div><div><p>us-w1</p></div></div></td><td><div><div><p><code>myapp.us-w1.cloudhub.io</code></p></div></div></td></tr><tr><td><div><div><p>US West (Oregon)</p></div></div></td><td><div><div><p>us-w2</p></div></div></td><td><div><div><p><code>myapp.us-w2.cloudhub.io</code></p></div></div></td></tr><tr><td><div><div><p>Canada (Central)</p></div></div></td><td><div><div><p>ca-c1</p></div></div></td><td><div><div><p><code>myapp.ca-c1.cloudhub.io</code></p></div></div></td></tr><tr><td><div><div><p>South America (Sao Paulo)</p></div></div></td><td><div><div><p>br-s1</p></div></div></td><td><div><div><p><code>myapp.br-s1.cloudhub.io</code></p></div></div></td></tr><tr><td><div><div><p>Asia Pacific (Singapore)</p></div></div></td><td><div><div><p>sg-s1</p></div></div></td><td><div><div><p><code>myapp.sg-s1.cloudhub.io</code></p></div></div></td></tr><tr><td><div><div><p>Asia Pacific (Sydney)</p></div></div></td><td><div><div><p>au-s1</p></div></div></td><td><div><div><p><code>myapp.au-s1.cloudhub.io</code></p></div></div></td></tr><tr><td><div><div><p>Asia Pacific (Tokyo)</p></div></div></td><td><div><div><p>jp-e1</p></div></div></td><td><div><div><p><code>myapp.jp-e1.cloudhub.io</code></p></div></div></td></tr><tr><td><div><div><p>EU (Ireland)</p></div></div></td><td><div><div><p>ir-e1</p></div></div></td><td><div><div><p><code>myapp.ir-e1.cloudhub.io</code></p></div></div></td></tr><tr><td><div><div><p>EU (Frankfurt)</p></div></div></td><td><div><div><p>de-c1</p></div></div></td><td><div><div><p><code>myapp.de-c1.cloudhub.io</code></p></div></div></td></tr><tr><td><div><div><p>UK (London)</p></div></div></td><td><div><div><p>uk-e1</p></div></div></td><td><div><div><p><code>myapp.uk-e1.cloudhub.io</code></p></div></div></td></tr><tr><th colspan="3"><p>MuleSoft Government Cloud</p></th></tr><tr><td><div><div><p>US Gov West</p></div></div></td><td><div><div><p>usg-w1.gov</p></div></div></td><td><div><div><p><code>myapp.usg-w1.gov.cloudhub.io</code></p></div></div></td></tr><tr><th colspan="3"><p>EU Control Plane Regions</p></th></tr><tr><td><div><div><p>EU (Ireland)</p></div></div></td><td><div><div><p>ir-e1.eu1</p></div></div></td><td><div><div><p><code>myapp.ir-e1.eu1.cloudhub.io</code></p></div></div></td></tr><tr><td><div><div><p>EU (Frankfurt)</p></div></div></td><td><div><div><p>de-c1.eu1</p></div></div></td><td><div><div><p><code>myapp.de-c1.eu1.cloudhub.io</code></p></div></div></td></tr></tbody></table>

Note that DNS records are unique to each control plane. Though the EU control plane supports some of
the same regions that the U.S. control plane supports, the DNS records are different.

Deploying to a region also affects your internal and external worker DNS address. For example, if
you are using the US control plane and deploy to the Ireland region, the DNS records for internal
and external IP addresses are `mule-worker-myapp.ir-e1.cloudhub.io` and
`mule-worker-internal-myapp.ir-e1.cloudhub.io`.

## Firewall Rules and Port Access

The only two ports exposed externally are `${http.port}` and `${https.port}` (by default 8081 and
8082 respectively). If you want to access other ports, you can do so through the
[Anypoint Virtual Private Cloud (Anypoint VPC)](https://docs.mulesoft.com/cloudhub/virtual-private-cloud) offering.

Additional ports can be opened inside the Anypoint VPC, for example, for JMX based monitoring. Refer
to the Firewall Rules section in [Anypoint VPC documentation](https://docs.mulesoft.com/cloudhub/virtual-private-cloud#firewall-rules).

## Dedicated Load Balancing Configurations

In some cases, you may want to set up a custom load balancing layer for your Mule workers, for
example, if you want to provide a custom domain name or SSL certificates.

Traffic can be routed from your load balancer to CloudHub workers through the internal or external
DNS record for your workers. This record contains an IP address for every worker in the application.
It is recommended that you set your DNS timeout to between 20-60 seconds so that any DNS changes are
propagated quickly and minimize impact.

You can set your own [dedicated load balancer](https://docs.mulesoft.com/cloudhub/cloudhub-dedicated-load-balancer) after configuring
your own [Anypoint VPC](https://docs.mulesoft.com/cloudhub/virtual-private-cloud).

## Avoid Public Discoverability for Applications on CloudHub

If you have [Anypoint VPC](https://docs.mulesoft.com/cloudhub/virtual-private-cloud) and a
[CloudHub dedicated load balancer](https://docs.mulesoft.com/cloudhub/cloudhub-dedicated-load-balancer), you can prevent your
applications hosted in CloudHub from being publicly accessible:

1.  Remove the [Anypoint VPC firewall rule](https://docs.mulesoft.com/cloudhub/virtual-private-cloud#firewall-rules) for ports 8081 and
    8082 using:

    1.  The **Firewall Rules** tab in your Anypoint VPC management center. Remove both rules with
        **source** `Anywhere (0.0.0.0/0)` and ports 8081 and 8082.

    2.  The Anypoint Platform CLI. Run the
        [`cloudhub vpc firewall-rules remove`](https://docs.mulesoft.com/cloudhub/cloudhub-cli#cloudhub-vpc-firewall-rules-remove)
        command with the index `1` and `3`.

2.  Create an [allowlist](https://docs.mulesoft.com/cloudhub/lb-allowlists) in your dedicated load balancer with the IP addresses you
    want to authorize.

> [!IMPORTANT] If you don’t have a
> [CloudHub dedicated load balancer](https://docs.mulesoft.com/cloudhub/cloudhub-dedicated-load-balancer), performing the first step is
> sufficient to ensure that applications deployed in your Anypoint VPCs are not publicly accessible.

## See Also

- [Providing an External HTTP/HTTPS Port when deploying to CloudHub](https://docs.mulesoft.com/cloudhub/developing-applications-for-cloudhub#providing-an-external-http-https-port)

- [CloudHub architecture](https://docs.mulesoft.com/cloudhub/cloudhub-architecture)

- [Virtual Private Cloud](https://docs.mulesoft.com/cloudhub/virtual-private-cloud)
