---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 32b16c56c2bb830b3ae2dca702497c14a005dd6c5e61ad38c46fb6c9500ca6ce
title: Access MuleSoft Government Cloud Plus
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/govcloud-plus/gov-cloud-plus-access.md
canonical_url: https://docs.mulesoft.com/govcloud-plus/gov-cloud-plus-access
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 479cf7adc9a7cdc30bfa5fdf6a7d929e2fef9ce5c52fe20e081dc34f2ac5ef85
description: MuleSoft Documentation Site
products:
  - MuleSoft Government Cloud Plus
latest: true
---
---
product: MuleSoft Government Cloud Plus
version: master
---

# Access MuleSoft Government Cloud Plus

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

MuleSoft Anypoint Platform on Salesforce Government Cloud Plus (MuleSoft Government Cloud Plus) uses
its own control plane.

## Sign In

Sign in to the control plane that holds your organization. Organizations and user accounts aren’t
shared with other clouds.

<table><colgroup><col> <col></colgroup><thead><tr><th>Control Plane</th><th>Platform URL</th></tr></thead><tbody><tr><td><p><a href="https://gprod1.platform.mulesoft.com">MuleSoft Government Cloud Plus</a></p></td><td><p><code>https://gprod1.platform.mulesoft.com</code></p></td></tr></tbody></table>

1.  Go to the platform URL.

2.  If you don’t have an account in that cloud, click **Sign Up** and create one.

3.  Enter your username and password, then click **Sign In**.

## Hostnames and Allowlists

Allow outbound HTTPS (port 443) to these hosts. Some Runtime Manager and ingest endpoints also use
port 8443.

When you set `anypoint.platform.base_uri` and `anypoint.platform.analytics_base_uri`, prefix the
Platform URL and Analytics ingest hosts with `https://`.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Cloud</th><th>Platform URL</th><th>Analytics ingest</th><th>Runtime Manager</th><th><code>amc_setup --region</code></th></tr></thead><tbody><tr><td><p>MuleSoft Government Cloud Plus</p></td><td><p><code>gprod1.platform.mulesoft.com</code></p></td><td><p><code>analytics-ingest.gprod1.platform.mulesoft.com</code></p></td><td><p><code>runtime-manager.gprod1.platform.mulesoft.com</code></p></td><td><p>Copy the command Runtime Manager generates when you add a server.</p></td></tr></tbody></table>

Don’t allowlist Anypoint Platform services by a single IP address. Some addresses are assigned
dynamically and can change.

## Configure Mule Properties

Set these properties when a Mule app must use API gateway with MuleSoft Government Cloud Plus, or
when you register a Hybrid Standalone instance to this control plane.

This example shows the properties configuration for MuleSoft Government Cloud Plus:

anypoint.platform.client\_id=<environment client ID>
anypoint.platform.client\_secret=<environment client secret>
anypoint.platform.base\_uri=https://gprod1.platform.mulesoft.com
anypoint.platform.analytics\_base\_uri=https://analytics-ingest.gprod1.platform.mulesoft.com

## See Also

- [MuleSoft Government Cloud Plus](https://docs.mulesoft.com/govcloud-plus/)

- [Configuring Mule to Access Anypoint Platform Control Planes](https://docs.mulesoft.com/control-planes/configuring-mule-control-planes)

- [Setting up Hybrid Standalone Instances](https://docs.mulesoft.com/hybrid-standalone/setting-hybrid-standalone)
