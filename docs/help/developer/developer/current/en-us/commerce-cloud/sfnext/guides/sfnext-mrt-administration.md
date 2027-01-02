---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ebe94bc2bf5663a12426b1d071fa933625dc3d863767545758bb88f071f48af
title: Managed Runtime Administration in Runtime Admin and Business Manager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-mrt-administration.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-mrt-administration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bdb359e036b6d82554f6cb0511a46f74874660a45a4b6632ffd9ed56b1aed94
products:
  - B2C Commerce
---
# Managed Runtime Administration in Runtime Admin and Business Manager

Manage your organizations, projects, environments, and bundles associated with your Storefront Next storefront or a linked Composable storefront with various tools, including the [Runtime Admin](https://runtime.commercecloud.com/) console, Business Manager, and Account Manager.

To automate these tasks, use the [Managed Runtime API](https://developer.salesforce.com/docs/commerce/storefront-next/references/mrt-admin?meta=Summary).

## Which Interface to Use

Use these interfaces to manage your storefront development resources.

- **Business Manager with the Developer Workspace Beta:** Environments, environment settings, deployments, environment variables, and redirects are accessible in Business Manager from the storefront page.
- **Business Manager without the Developer Workspace Beta:** Environments are accessible in Business Manager from the storefront page. Deployments, environment settings, environment variables, redirects are in Runtime Admin.
- **Runtime Admin:** The storefront uses Runtime Admin. Open [Runtime Admin](https://runtime.commercecloud.com/) and select the project for the storefront.

**note:** During the beta, deployment notifications stay in Runtime Admin even when the storefront uses Business Manager.

## Permissions

Grant access in the interface the storefront uses.

- **Runtime Admin:** Ask a B2C Commerce administrator to add the **Managed Runtime User** or **Managed Runtime Admin** role in Account Manager. To assign organization and project roles, see [Organization](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guides/managed-runtime-administration.md#organization) and [Users](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guides/managed-runtime-administration.md#users) in [Managed Runtime Administration](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guides/managed-runtime-administration.md).
- **Business Manager:** Create roles and assign storefront permissions. See [Manage Roles and Permissions for Your Storefront in Business Manager (Beta)](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-users.md). A Business Manager admin needs the **Business Administrator** role in Account Manager, or a role for the Business Manager module and organization context with read-write access to storefronts. During the beta, a user who works in Business Manager also needs a matching Managed Runtime project role. See [Create a Role in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_roles.htm&type=5) in _Salesforce Help_.

## Environments

An environment is the cloud infrastructure and configuration for one deployed storefront. When you create a storefront in Business Manager, the storefront includes the embedded content delivery network (eCDN) and a default domain. The default domain maps to the Managed Runtime site.

For environment concepts, including production environments, see the [Managed Runtime Overview](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-mrt-overview.md).

### Create an Environment in Business Manager

See [Create an Environment in Business Manager](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-mrt-create-environment.md).

### Supported Regions

All supported regions have a paired backup region for failovers. The region list is the same in Runtime Admin and Business Manager. Make sure that your application runs correctly in the selected primary and backup regions:

<table>
  <thead>
    <tr>
      <th colspan="1" rowspan="1">Primary Region</th>
      <th colspan="1" rowspan="1">Backup Region</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td colspan="1" rowspan="1"><code>us-east-1</code> - US East (N. Virginia)</td>
      <td colspan="1" rowspan="1"><code>us-east-2</code> - US East (Ohio)</td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1"><code>us-east-2</code> - US East (Ohio)</td>
      <td colspan="1" rowspan="1"><code>us-east-1</code> - US East (N. Virginia)</td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1"><code>us-west-1</code> - US West (N. California)</td>
      <td colspan="1" rowspan="1"><code>us-west-2</code> - US West (Oregon)</td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1"><code>us-west-2</code> - US West (Oregon)</td>
      <td colspan="1" rowspan="1"><code>us-west-1</code> - US West (N. California)</td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1"><code>ca-central-1</code> - Canada (Central)</td>
      <td colspan="1" rowspan="1"><code>us-east-2</code> - US East (Ohio)</td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1"><code>sa-east-1</code> - South America (São Paulo)</td>
      <td colspan="1" rowspan="1"><code>us-east-1</code> - US East (Northern Virginia)</td>
    </tr>    
    <tr>
      <td colspan="1" rowspan="1"><code>ap-south-1</code> - Asia Pacific (Mumbai)</td>
      <td colspan="1" rowspan="1"><code>ap-south-2</code> - Asia Pacific (Hyderabad)</td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1"><code>ap-south-2</code> - Asia Pacific (Hyderabad)</td>
      <td colspan="1" rowspan="1"><code>ap-south-1</code> - Asia Pacific (Mumbai)</td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1"><code>ap-southeast-1</code> - Asia Pacific (Singapore)</td>
      <td colspan="1" rowspan="1"><code>ap-northeast-2</code> - Asia Pacific (Seoul)</td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1"><code>ap-southeast-2</code> - Asia Pacific (Sydney)</td>
      <td colspan="1" rowspan="1"><code>ap-southeast-1</code> - Asia Pacific (Singapore)</td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1"><code>ap-southeast-3</code> - Asia Pacific (Jakarta)</td>
      <td colspan="1" rowspan="1"><code>ap-southeast-1</code> - Asia Pacific (Singapore)</td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1"><code>ap-northeast-2</code> - Asia Pacific (Seoul)</td>
      <td colspan="1" rowspan="1"><code>ap-southeast-1</code> - Asia Pacific (Singapore)</td>
    </tr>     
    <tr>
      <td colspan="1" rowspan="1"><code>ap-northeast-1</code> - Asia Pacific (Tokyo)</td>
      <td colspan="1" rowspan="1"><code>ap-northeast-3</code> - Asia Pacific (Osaka)</td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1"><code>ap-northeast-3</code> - Asia Pacific (Osaka)</td>
      <td colspan="1" rowspan="1"><code>ap-northeast-1</code> - Asia Pacific (Tokyo)</td>
    </tr>    
    <tr>
      <td colspan="1" rowspan="1"><code>eu-west-1</code> - EU (Ireland)</td>
      <td colspan="1" rowspan="1"><code>eu-west-3</code> - EU (Paris)</td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1"><code>eu-west-2</code> - EU (London)</td>
      <td colspan="1" rowspan="1"><code>eu-west-1</code> - EU (Ireland)</td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1"><code>eu-west-3</code> - EU (Paris)</td>
      <td colspan="1" rowspan="1"><code>eu-central-1</code> - EU (Frankfurt)</td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1"><code>eu-central-1</code> - EU (Frankfurt)</td>
      <td colspan="1" rowspan="1"><code>eu-west-3</code> - EU (Paris)</td>
    </tr>    
    <tr>
      <td colspan="1" rowspan="1"><code>eu-central-2</code> - EU (Zurich)</td>
      <td colspan="1" rowspan="1"><code>eu-central-1</code> - EU (Frankfurt)</td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1"><code>eu-south-1</code> - EU (Milan)</td>
      <td colspan="1" rowspan="1"><code>eu-central-1</code> - EU (Frankfurt)</td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1"><code>me-central-1</code> - Middle East (United Arab Emirates)</td>
      <td colspan="1" rowspan="1"><code>eu-west-2</code> - EU (London)</td>
    </tr>
    <tr>
      <td colspan="1" rowspan="1"><code>il-central-1</code> - Israel (Tel Aviv)</td>
      <td colspan="1" rowspan="1"><code>eu-west-2</code> - EU (London)</td>
    </tr>         
  </tbody>
</table>

### Deploy a Bundle

- **Runtime Admin:** See [Deploy a Bundle](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guides/managed-runtime-administration.md#deploy-a-bundle).
- **Business Manager:** See [Deploy Your Storefront from Business Manager (Beta)](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-deployments.md).

### Edit Environment Settings

- **Business Manager (Developer Workspace Beta):** Edit settings on the storefront page in Business Manager. See [Edit Environment Settings](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-environments.md#edit-environment-settings).
- **Business Manager:** Go to **Administration > Sites > Storefronts**, click the storefront, and then next to the environment, click the caret and click **Edit**. Log in to Runtime Admin opens in a new tab and access Environment Settings.
- **Runtime Admin:** Log in to [Runtime Admin](https://runtime.commercecloud.com/). From the project, click the environment, and then click **Environment Settings**. Click **Edit** next to **General** settings or **Advanced** settings.

From environment settings, you can complete these tasks:

- Rename an environment or environment ID.
- Change the deployment region. See [Supported Regions](#supported-regions).
- Enable or disable source maps. See [Source Maps](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-environments.md#source-maps).
- Mark an environment as production. See [Production Environments](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-mrt-overview.md#production-environments).
- Enable or disable Log Center logs and metrics. In Runtime Admin, the controls are under **Observability**. See [Log Center Logs and Metrics](#log-center-logs-and-metrics).
- Add, edit, or remove site IDs associated with an environment.

**note:** Cookies are always enabled for Storefront Next and can't be disabled. See [Storage and Sessions](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-storage-sessions.md).

### Server-Side Rendering Architecture

Managed Runtime supports the ARM processor architecture for Server-Side Rendering (SSR) for Storefront Next. The ARM architecture represents the underlying compute infrastructure used to render your storefront.

ARM processors offer several advantages.

- **Enhanced Performance**: ARM architecture provides efficient processing capabilities optimized for modern web workloads.
- **Modern Infrastructure**: Built on the latest cloud computing technologies.

## Environment Variables

See [Environment Variables](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-mrt-environment-vars.md). That topic has the steps for Runtime Admin and for Business Manager.

## Redirects

Use a redirect to forward a request from one URL to another. Redirects can help avoid disruptions to the user experience caused by changes to your storefront. For example, consider a seasonal campaign page for spring. When the spring campaign ends and is replaced with a summer campaign, you can redirect from the spring URL to the summer URL.

Redirects is a powerful feature that can have significant security consequences on your storefront, including redirecting to malicious URLs or assets. Be careful when assigning roles to users that give them Redirect access.

**tip:** Before creating a redirect in a production environment, we recommend that you create it in a staging environment first.

- **Runtime Admin:** See [Redirects](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guides/managed-runtime-administration.md#redirects) in [Managed Runtime Administration](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guides/managed-runtime-administration.md).
- **Business Manager:** See [URL Redirects](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-environments.md#url-redirects).

## Log Center Logs and Metrics

Log Center provides a single location to access logs from Managed Runtime (MRT) and your B2C Commerce instance. Log Center logs and Log Center metrics are independently configurable for any environment, as long as the environment is associated with a B2C Commerce instance. Unlike uptime monitoring, enabling Log Center logs or metrics doesn't require marking the environment as production. See [Debug Your Storefront in Production Using Log Center](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-debug-log-center.md).

Enable Log Center logs and Log Center metrics independently in Environment Settings, under **Observability**.

**note:** An environment must be associated with a B2C Commerce instance before you can enable Log Center logs or metrics. See [Edit Environment Settings](#edit-environment-settings).

**See Also**

- [View Logs in Log Center](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-logging.md#view-logs-in-log-center)
- [Debug Your Storefront Next Site Using Log Center](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-debug-log-center.md)
