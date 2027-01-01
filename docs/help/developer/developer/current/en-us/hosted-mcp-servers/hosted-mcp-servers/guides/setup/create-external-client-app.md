---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e6893471fa2284667e66dcb5d2f612ba86daa2887ab8c4de2ef7ea03d0648d8
title: About External Client Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/guides/setup/create-external-client-app.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/create-external-client-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c21793bfa3acbbe5e07cba37dba1cb4ac641723760c2cf756517b3b447589d55
products:
  - Salesforce Platform
---
# About External Client Apps

To integrate third-party applications with your Salesforce org via APIs and security controls, you must use an External Client App for registration and enablement.

> **Important:** For new MCP setups, register your agent in the Headless Toolkit App instead. Registering your agent sets up the External Client App for you in the background. Use this topic only to review or maintain an External Client App that you already configured for MCP. The Salesforce MCP Server and the Metadata Grounding MCP Server require a registered agent.
>
> Existing External Client Apps with the MCP scope keep working until December 8, 2027. After that date, only registered agents can connect to hosted MCP servers.



## Enhance Security for Production

Before deploying your MCP integration to production, consider implementing these additional security measures. Each enhancement is independent and can be applied based on your organization's security requirements.

### Require Client Secrets (Web-Based Clients Only)

For web-based MCP clients, requiring a client secret adds an additional layer of verification during authentication. The MCP client must present both the client ID and a secret to authenticate.

**When to use:** Web-based MCP clients where the secret can be securely stored on the server side.

**When to avoid:** Desktop applications, unless the vendor confirms secure secret storage. Embedded secrets in desktop applications can potentially be exposed through decompilation.

**To enable:**

1. In your External Client App settings, expand the **Security** section.
2. Select **Require Secret for Web Server Flow**.
3. Generate and securely store the client secret.
4. Configure your MCP client with both the consumer key and client secret.

### Restrict Access to Specific Users

By default, any user in your org can authenticate through the External Client App. You can limit access to specific users by requiring a custom Permission Set.

**When to use:** When you need granular control over which users can access MCP servers through this client.

**To enable:**

1. Create a custom Permission Set that includes the necessary permissions for MCP server access.
2. In your External Client App settings, navigate to **OAuth Policies**.
3. Configure the policy to require the Permission Set for pre-authorization.
4. Assign the Permission Set only to authorized users.

### Restrict Connections by IP Address

If your MCP client connects from known IP address ranges, you can restrict the External Client App to accept connections from only those addresses.

**When to use:** When your MCP client operates from predictable, stable IP ranges.

**Important:** Some MCP clients operate from IP ranges that exceed Salesforce's allowlist capacity. Verify with your MCP client vendor before enabling IP restrictions.

**To enable:**

1. In your External Client App settings, navigate to **OAuth Policies**.
2. Add the allowed IP address ranges.
3. Save your changes.

### Shorten Token Lifecycle

By default, refresh tokens remain valid indefinitely. Shortening their validity period limits exposure if tokens are compromised.

**Recommended settings:**

- **Refresh Token Validity:** 30 days or less
- **Refresh Token Rotation:** Enable to invalidate old tokens when new ones are issued

**To enable:**

1. In your External Client App settings, navigate to **OAuth Policies**.
2. Set **Refresh Token Validity** to 30 days or your preferred timeframe.
3. Enable **Refresh Token Rotation**.
4. Save your changes.

### Enable Single Logout

When single logout is enabled, revoking a Salesforce session terminates the corresponding MCP client session simultaneously.

**When to use:** When you need immediate access revocation, such as when employees leave the organization.

**To enable:**

1. In your External Client App settings, navigate to **Session Settings**.
2. Enable **Single Logout**.
3. Save your changes.
