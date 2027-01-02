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

- [MuleSoft Government Cloud Plus](./)

- [Configuring Mule to Access Anypoint Platform Control Planes](../control-planes/configuring-mule-control-planes)

- [Setting up Hybrid Standalone Instances](../hybrid-standalone/setting-hybrid-standalone)
