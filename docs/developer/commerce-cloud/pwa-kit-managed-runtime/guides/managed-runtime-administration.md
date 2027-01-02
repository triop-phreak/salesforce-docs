---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8caa2f9201e02422ff6aebb0d931190a8f4f6e90d2df3049685db71ff10fe01
title: Managed Runtime Administration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/pwa-kit-managed-runtime/guides/managed-runtime-administration.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/managed-runtime-administration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33360dd03a00841037513c310ed9cfd32830af99d950deca806647d09691f207
products:
  - B2C Commerce
---
# Managed Runtime Administration

Managed Runtime makes it easy to manage your organizations, projects, environments, and bundles associated with your PWA Kit storefront. This guide describes the growing list of administration tasks that are possible in the web-based [Runtime Admin](https://runtime.commercecloud.com/) tool. All of the administration tasks described in this guide, and many more, can also be done using the [Managed Runtime API](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/references/mrt-admin?meta=Summary).

**important:** Before you continue, make sure that you have access to Managed Runtime and [Runtime Admin](https://runtime.commercecloud.com/). To provision Managed Runtime, contact your Success Manager. For Runtime Admin, contact your B2C Commerce administrator and ask them to add either one of the following roles to your account using Account Manager: **Managed Runtime User** or **Managed Runtime Admin**.

## Organization

Organization-level administration allows you to manage users and certificates across all projects within your organization. These tasks are typically performed by organization admins or users with specific organizational permissions.

### Managing Organization Users

Organization admins can manage user access and permissions at the organization level, which affects user access across all projects within the organization.

#### Add Organization Users

To add a user at the organization level:

1. Log in to [Account Manager](https://account.demandware.com/).
2. Find the users in your organization that need access.
3. Add the **Managed Runtime Admin** or **Managed Runtime User** role and save.
   Users should now be able to log into [Runtime Admin](https://runtime.commercecloud.com/) for your organization.

**note:** Users added at the organization level still need to be assigned specific project roles to access individual projects.

#### Edit Organization User Permissions

To modify a user's organization-level permissions:

1. Navigate to **Organization Users**.
2. Click **Edit** next to the user's name.
3. Modify the permissions as needed.
   - **Certificates**: Allows the user to view, request, manage, and renew TLS certificates.
   - **View All Projects**: Allows read-only access to all projects within the organization.
4. Click **Save**.

#### Remove Organization Users

To remove a user from the organization:

1. Log in to [Account Manager](https://account.demandware.com/).
2. Find the users in your organization that need access.
3. Remove the **Managed Runtime Admin** or **Managed Runtime User** role and save.

**warning:** Removing a user from Managed Runtime revokes their access to all projects within the organization.

### Certificate Management

Organization admins and users with the **Manage Certificates** permission can manage TLS certificates for environments using the Managed Runtime CDN.

#### Prerequisites for Certificate Management

- Organization Admin role OR **Manage Certificates** permission.
- Access to [Runtime Admin](https://runtime.commercecloud.com/).

#### Request a Certificate

To request a new TLS certificate:

1. Log in to [Runtime Admin](https://runtime.commercecloud.com/).
2. Navigate to **Certificates** for an organization.
3. Click **Request Certificate**.
4. Enter the domains you want to include in the certificate.
   - Fully qualified domains (e.g., `www.example.com`, `staging.example.com`)
   - Wildcard domains (e.g., `*.example.com`)
5. Click **Send Request**.

The certificate request will be processed, and you'll receive domain validation instructions.

#### Domain Validation

After requesting a certificate, you must validate domain ownership.

1. Navigate to **Certificate** and click on the pending certificate.
2. Copy the CNAME records provided for domain validation.
3. Add these CNAME records to your DNS configuration.
4. Validation records must be created within **72 hours** of receiving the validation details.
5. After the DNS records are in place, the certificate request will be validated and available to use with any environments within the organization.

Example validation record:

```
_xyz.example.com    CNAME    _abc.acm-validations.aws
```

#### Monitor Certificate Status

To view the status of your certificates:

1. Navigate to **Certificates**.
2. View the certificate list with validation status indicators.
   - **In Progress**: Awaiting domain validation.
   - **Validation Completed**: Certificate is validated and ready for use.
   - **Failed**: Validation failed because the provided CNAME record wasn't added on time.

#### Certificate Renewal

Managed Runtime automatically renews certificates as long as:

- The domain validation CNAME records remain in place.
- The certificate is actively used by at least one environment.

Members of the certificate's organization receive email notifications as a certificate approaches expiration, unless they've opted out in their email preferences: a renewal-pending notification 40 days before expiry, and expiration reminders at 30, 15, 7, and 2 days before expiry.

#### Associate Certificates with Environments

To use a certificate with an environment:

1. Go to the project's Overview page.
2. Click the environment name.
3. Click **Environment Settings**.
4. Under **Advanced** settings, click **Edit**.
5. Select the appropriate certificate from the **Certificate** dropdown.
6. For wildcard certificates, provide a valid subdomain.
7. Click **Update**.
8. Follow the instructions in [Launching Your Storefront](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/launching-your-storefront.md#6-perform-the-cutover).

**important:** - Users must have the **Project Admin** or **Project Developer** role and the organization **View** or **Manage** certificate permission to change certificates.
- Certificates can only be used with environments in the same organization.
- Changes to certificate associations require environment redeployment.

#### Certificate Troubleshooting

If you encounter issues with certificates:

- **Domain Validation Fails**: Verify CNAME records are correctly configured and propagated with the validation window.

## Projects

Projects help you manage multiple environments within an organization. Every PWA Kit project needs a corresponding project within Managed Runtime for deploying and hosting the storefront code on Salesforce’s public cloud infrastructure.

**note:** Use the [B2C CLI](https://developer.salesforce.com/docs/commerce/b2c-commerce/guides/b2c-developer-tooling.md) for Managed Runtime administration:

```bash
export MRT_API_KEY='your-runtime-admin-api-key'

# List projects.
npx @salesforce/b2c-cli mrt project list

# Deploy a bundle.
npx @salesforce/b2c-cli mrt bundle deploy 12345 --project my-storefront --environment staging

# List environments, variables, and redirects.
npx @salesforce/b2c-cli mrt env list --project my-storefront
npx @salesforce/b2c-cli mrt env var list --project my-storefront --environment staging
npx @salesforce/b2c-cli mrt env redirect list --project my-storefront --environment staging
```

See [MRT commands](https://salesforcecommercecloud.github.io/b2c-developer-tooling/cli/mrt.html).

### Create a Project

To create a project in Runtime Admin:

1.  Log in to [Runtime Admin](https://runtime.commercecloud.com).
2.  Click **New Project**.
3.  Under **Add New Project Details**, enter a name for the project.
4.  Under **Set Environment Defaults**, review the default settings that apply to new environments in the project. Server-Side Cookie Access is enabled by default for new projects, which lets your storefront access and manage cookies from server-side code. To turn it off, clear the setting.
5.  Click **Create Project**.

**note:** When you first create a project, your site isn’t accessible on the web until after the necessary cloud infrastructure is deployed. This deployment process can take up to 40 minutes.

### Find a Project in Runtime Admin

The instructions for the rest of the administration tasks in this guide all assume that you’re starting from a project Overview page in Runtime Admin.

To find an existing project and open its Overview page:

1.  Log in to [Runtime Admin](https://runtime.commercecloud.com/).
2.  Select an organization from the organization menu (top left), if necessary.
3.  Click the name of the project. (To see the project, you must be assigned one of the project roles described previously.)

![Associated screenshot](https://developer.salesforce.com/docs/media/pwa-kit-managed-runtime/runtime-admin-1.png)

To find a project quickly, use the project search box to filter across all the projects in your organization, not just the ones on the current page. You can also choose how many projects to show per page (20, 50, or 100). Your search term and page size are saved in the page URL, so you can bookmark or share a filtered view.

To quickly switch between projects, use the project menu at the top of the page.

### View and Edit Project Settings

The Project Settings page is where you can do the following tasks:

- Look up the project ID and ensure that it matches a PWA Kit configuration.
- Edit the project ID.
- View and edit the project’s name and URL.
- Set environment defaults, including the default server architecture and proxy user agent for new environments.
- Delete the project.
- Manage deployment notifications. (See next section.)

To access the Project Settings page:

1.  Go to a project’s Overview page.
2.  Click Project Settings from the left navigation.

To edit the settings, click **Edit**, make your edits, and click **Update**. To discard your edits, click **Cancel**.

To delete a project, click **Delete**, enter the project name to confirm, and click **Yes, Delete**. To keep the project, click **No, Keep**.

## Deployment Notifications

You can choose to be notified by email whenever any of the following deployment events happen:

- Start Deployment
- Successful Deployment
- Failed Deployment

### Add a Notification

To add a notification:

1.  Go to a project’s Overview page.
2.  Click **Project Settings** from the left navigation.
3.  Click **Add Notification**.
4.  Select one or more environments to be notified about.
5.  Select one or more deployment events.
6.  Enter email addresses for all notification recipients.
7.  Click **Add Notification**.

![Associated screenshot](https://developer.salesforce.com/docs/media/pwa-kit-managed-runtime/runtime-admin-5.png)

### Edit a Notification

To edit a notification:

1.  Go to a project’s Overview page.
2.  Click **Project Settings** from the left navigation.
3.  Click the **...** button next to the notification.
4.  Click **Edit**.
5.  Change any of the notification settings.
6.  Click **Update Notification**.

![Associated screenshot](https://developer.salesforce.com/docs/media/pwa-kit-managed-runtime/runtime-admin-6.png)

### Remove a Notification

To remove a notification:

1.  Go to a project’s Overview page.
2.  Click **Project Settings** from the left navigation.
3.  Click the **...** button next to the notification.
4.  Click **Remove**.
5.  Click **Yes, Remove**.

![Associated screenshot](https://developer.salesforce.com/docs/media/pwa-kit-managed-runtime/runtime-admin-7.png)

## Environments

Environments are used to separate your production storefront from other storefronts that are deployed for other purposes, such as development or testing. To learn more about environments and other related concepts, see the [Managed Runtime Overview](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/mrt-overview.md).

### Create an Environment

To create an environment in Runtime Admin:

1.  Go to a project’s Overview page.
2.  Click **New Environment**
3.  Enter a name for the environment.
4.  Select a [region](#supported-regions) for deploying to Salesforce’s public cloud infrastructure.
5.  If the environment is a production environment:

    - Mark it as production. If you have reached your limit of production environments, contact Support. For more information, see [Production Environments](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/mrt-overview.html#production-environments).
    - Add one or more site IDs to associate with the environment.

6.  Select a B2C Commerce instance to connect to the environment.
7.  Click **Complete Setup**.

**note:** - The default region for new environments is US East (N. Virginia) because it’s located closest to on-demand sandboxes, which are commonly associated with development and testing environments.
- If you previously created an environment, you can [Edit Environment Settings](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/managed-runtime-administration.html?#edit-environment-settings) to connect it to a B2C Commerce instance and one or more site IDs.
- Non-production environments have lower capacity limits, reflecting their use for development and testing traffic. Production environments also receive additional internal monitoring by Salesforce. For details, see [Production Environments](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/mrt-overview.html#production-environments).

### Supported Regions

All supported regions have a paired backup region for failovers. You're responsible for ensuring that your application runs correctly in the selected primary and backup regions:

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

For any site that uses PWA Kit and Managed Runtime, you can only designate **one bundle at a time** as deployed for each environment.

1.  Go to a project’s overview page.
2.  Click the name of the environment you want to deploy to. For example: **production**.
3.  Under the heading **Bundles**, click the **Deploy** button next to the bundle you want to deploy.
4.  Click **Confirm Deploy**.
5.  Wait until the deployment is complete.

When the deployment has successfully completed, the bundle appears underneath the heading **Deployed Bundle**. (For your first deployment to a new environment, the process can take up to an hour to complete.)

If the deployment fails because a proxy path is defined in both the bundle and the environment, see [Duplicate Proxy Path](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/pushing-and-deploying-bundles.md#duplicate-proxy-path).

### Delete a Bundle

For any site that uses PWA Kit and Managed Runtime, you can delete only non-deployed bundles form a project.

1.  In the project’s overview page, click an environment.
2.  Select one or more bundles that aren't currently deployed.
3.  Click **Delete**.
4.  When asked to confirm, click **Delete**.
5.  Wait until the deletion is completed.

Deletions are handled asynchronously and can take time to process.

### Edit Environment Settings

The Environment Settings page is where you can do many administration tasks in one place, including:

- Rename an environment or environment ID.
- Change the deployment region.
- Enable or disable server-side cookies. New projects have Server-Side Cookie Access enabled by default. Existing projects continue to have server-side cookies turned off by default. See [Personalize with Cookies](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/personalize-with-cookies.md).
- Enable or disable [Source Maps](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/debugging.html#source-maps).
- Allow traffic with specific IP addresses or a trusted access control header to access an environment. See [Access Control Headers](#access-control-headers).
- Configure proxies for an environment. See [Proxying Requests](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/proxying-requests.md).
- Control whether proxied requests forward the shopper's original user agent or replace it with the Amazon CloudFront infrastructure user agent. See [Proxying Requests](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/proxying-requests.md#request-modifications).
- Mark an environment as production.
- Enable or disable Log Center logs and metrics under Observability settings. See [Log Center Logs and Metrics](#log-center-logs-and-metrics).
- Add, edit, or remove site IDs associated with an environment.
- Add or edit an environment’s connection to a B2C Commerce instance.
- Delete an environment.

To access the Environment Settings page:

1.  Go to a project’s Overview page
2.  Click the name of the environment whose settings you want to edit.
3.  Click **Environment Settings** from the left navigation.

To make edits, click the **Edit** button next to either the **General** settings or the **Advanced** settings. After making your edits, click **Update** to save your changes or click **Cancel** to discard your changes.

### Server-Side Rendering Architecture

Managed Runtime supports two processor architectures for Server-Side Rendering (SSR): ARM and x86. The architecture determines the underlying compute infrastructure used to render your storefront.

#### ARM Architecture (Default for New Projects)

ARM architecture is the default for all new projects created in Managed Runtime. ARM processors offer several advantages.

- **Enhanced Performance**: ARM architecture provides efficient processing capabilities optimized for modern web workloads.
- **Modern Infrastructure**: Built on the latest cloud computing technologies.

**Who Can Use It**: All new Managed Runtime projects automatically use ARM architecture.

#### x86 Architecture (Scheduled for Retirement)

**warning:** The x86 architecture is retiring on **January 31, 2027**. After that date, environments running on x86 can't be deployed. Environments aren't deleted and continue to respond to requests. Switch your environments to ARM before this date to avoid deployment disruptions.

The x86 architecture is available for existing customers until its retirement on January 31, 2027.

**Who**: Existing customers with projects created before ARM architecture was introduced can continue using x86 until January 31, 2027.

#### Choosing an Architecture

- **New Projects**: ARM architecture is automatically selected and is the recommended choice for all new projects.
- **Existing projects**: x86 architecture is retiring on January 31, 2027. Switch your environments to ARM before this date to avoid deployment disruptions. Admins can switch existing environments to ARM at any time in Runtime Admin under environment settings. Most projects require no code changes. If your project uses architecture-specific native modules, test in a non-production environment before switching production.

#### Project-Level Default Architecture

You can set a default architecture at the project level that automatically applies to all new environments created within that project. This setting streamlines environment creation by eliminating the need to select an architecture for each new environment.

How to Set Project-Level Default:

1. Go to a project's Overview page.
2. Click **Project Settings** from the left navigation.
3. Under **Environment Defaults** and **Server Architecture**, select either **ARM** or **x86**.
4. Click **Update**.

All new environments created in the project automatically use the selected default architecture. Existing environments aren't affected by changes to the project-level default.

### Clear an Environment's CDN Cache

You can clear some or all of an environment's cached content in the content delivery network (CDN). Clearing the CDN cache helps to ensure that shoppers see the most recent and accurate version of content on your site.

Use the [projects_target_invalidation_create](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/references/mrt-admin?meta=projects_target_invalidation_create) API to clear all cached content, specific URLs, or directories.

It's not possible to clear the CDN cache in Runtime Admin. However, when you redeploy a bundle, that clears all cached content for the associated environment.

**note:** Invalidation of the CDN cache temporarily results in slower performance for the first shoppers accessing the site after the invalidation.

## Environment Variables

See [Environment Variables](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/environment-variables.md).

## Log Center Logs and Metrics

Log Center logs and Log Center metrics are independently configurable for any environment, as long as the environment is associated with a B2C Commerce instance. Unlike production monitoring, enabling Log Center logs or metrics doesn't require marking the environment as production.

### Usage

Enable Log Center logs and Log Center metrics under **Observability** in [Environment Settings](#edit-environment-settings). You can enable either setting independently.

**note:** An environment must be associated with a B2C Commerce instance before you can enable Log Center logs or metrics. See [Edit Environment Settings](#edit-environment-settings).

**See Also**

- [Debug Using Log Center](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/debugging.md#debug-using-log-center)

## Access Control Headers

Access control headers allow you to restrict access to an environment so that only trusted traffic coming from your content delivery network (CDN) or development team is allowed. Restricting access is important to ensure that bots don't go around your CDN perimeter security settings and to ensure that search crawlers don’t index content from the wrong domain or environment.

If Allowed IP addresses are also set, requests with either a valid IP address or an access control header are allowed through.

**note:** Access control headers secure traffic arriving at MRT from your CDN. To secure traffic from MRT to the B2C Commerce API (SCAPI), see [Restrict SCAPI Access to Managed Runtime Traffic](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/scapi-request-identification.md).

### Usage

Set access control headers by using the [Advanced Environment Settings](#edit-environment-settings) or the [projects_target_access_control_header_create](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/references/mrt-admin?meta=projects_target_access_control_header_create) API.

Incoming requests are allowed only if an `x-sfdc-access-control` request header is present with a valid value.

### Constraints

A header value is made up of your chosen set of characters. Each header value:

- Must be at least 9 characters long
- Can contain up to 128 characters
- Can be a combination of alphanumeric characters and `-` and `_` characters

Access control headers are not available to code running in a Managed Runtime environment.

### Rotate Access Control Headers

You’re responsible for ensuring that the access control header value is securely stored and shared only with trusted individuals. We strongly recommend rotating the access control header on a regular basis.

To rotate an access control header:

- Add an access control header value to the Managed Runtime environment by using the [Advanced Environment Settings](#edit-environment-settings) or the [projects_target_access_control_header_create](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/references/mrt-admin?meta=projects_target_access_control_header_create) API.
- Wait for the Environment redeploy to complete successfully. Verify requests to the environment with the new header value succeed with a command such as:

```bash
curl https://myproject-mytarget.mobify-storefront.com/ -H "x-sfdc-access-control: 123456789" -o /dev/null
```

- Update your CDN or browser to send the `x-sfdc-access-control` request header with the updated value.
- Test that traffic is being allowed through as expected.
- Remove the original access control header value by using the [Advanced Environment Settings](#edit-environment-settings) or the [projects_target_access_control_header_create](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/references/mrt-admin?meta=projects_target_access_control_header_create) API.

**See Also**

- [Configure Your Environment](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/launching-your-storefront.md#5-configure-your-environment)

## Static Outbound IP Addresses

**important:** The Static Outbound IP Addresses feature is disabled by default. To enable it, contact [Salesforce Customer Support](https://help.salesforce.com/s/). After it's enabled for the organization, turn it on or off per project or environment.

Static outbound IP addresses let you secure traffic from your MRT environment to third-party systems by allowlisting a known set of IPs. Without this feature, outbound requests use the general AWS IP range for EC2, which is broad and can change without notice. When static outbound IPs are enabled, outbound requests from the SSR server use a fixed set of IP addresses. All environments in the same region within your organization share the same static IPs. Static IP addresses don’t change until you disable static outbound IP addresses for all environments with the same region.

To test static outbound IP addresses, enable the feature in a non-production environment. We recommend you turn on logging. See [Debug Using Log Center](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/debugging.md#debug-using-log-center). Next, set up third-party allowlists. Then repeat the steps in the production environment.

**note:** Static outbound IP addresses apply only to direct requests from the SSR server. Proxy requests don't use static IPs. Composable Storefront projects that rely on [proxies](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/proxying-requests.md) for outbound requests must make those requests directly from server-side code by using custom API routes to use the static IP addresses.

### Enable Static Outbound IP Addresses in the User Interface

Enable Static Outbound IP Addresses in Runtime Admin in Environment Settings, under Advanced, by selecting **Static Outbound IP Addresses**. See [Edit Environment Settings](#edit-environment-settings). Set the default project value for this setting in Project Settings.

Starting with the B2C Commerce 27.1 release, if your organization opted in to the [Developer Workspace beta](https://developer.salesforce.com/docs/commerce/sfnext/guides/sfnext-developer-workspace.md), enable Static Outbound IP Addresses in Business Manager in Environment Settings, under Deployment Management, by selecting **Static Outbound IP Addresses**. See [Edit Environment Settings](https://developer.salesforce.com/docs/commerce/sfnext/guides/sfnext-environments.md#edit-environment-settings). Set the default storefront value for this setting in Storefront Settings.

### Enable Static Outbound IP Addresses Using the API

To enable static outbound IP addresses for an environment, use the Managed Runtime API:

```bash
PATCH /api/projects/<project_slug>/target/<target_slug>/
{
  "ssr_static_ips": true
}
```

You can also set a default for new environments at the project level using the [Project Settings](#view-and-edit-project-settings) page in Runtime Admin or the Managed Runtime API.

After the environment redeploys, the assigned IP addresses are available on the environment.

To retrieve the static outbound IP addresses assigned to an environment, use the Managed Runtime API:

```bash
GET /api/projects/<project_slug>/target/<target_slug>/
```

The response includes `ssr_static_outbound_ips`, an array of IP addresses:

```json
{
  "ssr_static_outbound_ips": ["1.2.3.4", "5.6.7.8"]
}
```

Add these IP addresses to the allowlist in your third-party system.

## Redirects

A redirect allows you to forward a request from the requested URL to a different URL. Redirects can help avoid disruptions to the user experience caused by changes to your storefront. For example, consider a seasonal campaign page for spring. When the spring campaign ends and is replaced with a summer campaign, you can redirect from the spring URL to the summer URL.

Redirects is a powerful feature that can have significant security consequences on your storefront, including redirecting to malicious URLs or assets. Please be careful when assigning roles to your users that give them Redirect access.

### Create a Redirect

**tip:** Before creating a redirect in a production environment, we recommend that you create it in a staging environment first.

You can also create one or more redirects using the [projects_target_redirect_create](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/references/mrt-admin?meta=projects_target_redirect_create) API endpoint.

To create a redirect using Runtime Admin:

1.  Go to a project’s Overview page.
2.  Click the name of the environment where you want to create the redirect.
3.  Click **URL Redirects** from the left navigation.
4.  Click **Create Redirect**.
5.  In the **Redirect From** field, enter a relative URL path. For example, to redirect visitors from the URL `www.example.com/winter`, enter `/winter`.
6.  In the **Redirect To** field, enter a relative URL path.
7.  If needed, enable forwarding of query parameters and the wildcard path. (More information on forwarding settings in a moment.)
8.  From the **Redirect Type** dropdown menu, select a redirect type based on the HTTP status code. (More information on status codes in a moment.)
9.  Click **Create Redirect**.

Let’s look at the options for creating a redirect in more detail.

#### Paths

The value that you enter in the **Redirect From** field must always be a _relative_ path. The **Redirect To** field can be either a relative path or a full URL. For example, imagine that we want to redirect visitors from `www.example.com/spring` to `www.example.com/summer`. The **Redirect From** field must be `/spring`. The **Redirect To** field can be either `/summer` or `www.example.com/summer`.

#### Wildcards

You can add an asterisk character (`*`) to the end of the **Redirect From** URL to indicate a wildcard. A wildcard matches any (0 or more) characters in the URL. For example, a redirect from `/a/*` would match `/a/`, `/a/b`, and `/a/b/c`.

A wildcard character can only be used at the end of the **Redirect From** URL.

Standard redirects are processed first by Managed Runtime, followed by redirects with wildcards.

#### HTTP Status Codes

Most redirects use the Permanent 301 status code, but you can also select Temporary 302. If you’re unsure which HTTP status code to use, consult this [status code explainer](https://moz.com/learn/seo/redirection) from MOZ.com.

#### Forwarding Query Parameters

Some requests contain query string parameters that you also want to include in the redirected request. For example, the relative path `/spring-landing-page` can be appended with a query string for analytics tracking, such as `/spring-landing-page?gclid=123`.

To enable query parameter forwarding, go to the **Forward** section of the form and select **Query Parameters**. Otherwise, query string parameters from the source URL aren’t included in the redirect URL.

What happens when both the **Redirect From** and **Redirect To** URLs both have query strings and forwarding is enabled? In this case, the redirect URL includes a combination of the two query strings. The query parameters from the **Redirect To** URL are appended to the query string in the request. For example, imagine your application receives a request for the relative path `/spring?year=2019`. If you’ve chosen to redirect `/spring` to `/summer?year=2020`, the redirect URL is `/summer?year=2019&year=2020` when forwarding is enabled.

#### Forwarding Wildcard Path

You can automatically include any path that comes after the wildcard portion of the **Redirect From** URL in the **Redirect To** URL. For example: if `/a/*` matches `/a/b/c` in the **Redirect From** URL, and the **Redirect To** URL is `/z/`, the redirect URL is `/z/b/c`.

To enable wildcard path forwarding, go to the **Forward** section of the form and select **Wildcard Path**.

### Clone Redirects

**tip:** We recommend that you always create redirects in a staging environment and clone them into production after testing them.

You can copy all the redirects from one environment to another using the clone redirects feature.

You can also clone redirects using the [projects_target_redirect_clone_create ](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/references/mrt-admin?meta=projects_target_redirect_clone_create) API endpoint.

To clone redirects using Runtime Admin:

1.  Go to a project’s Overview page.
2.  Click the name of the environment that contains the redirects that you want to clone.
3.  Click **URL Redirects** from the left navigation.
4.  Click **Clone Redirects**. The **Clone Redirects** form appears. The current environment is listed under **From Environment** (the source).
5.  Under **To Environment**, select the environment that you want to clone the redirects into (the destination).
6.  Click **Clone n Redirects**. (Where n is the number of redirects to be cloned.)

**warning:** When you clone redirects, you’re replacing _all_ the redirects in the destination environment with _all_ the redirects from the source environment.

### Edit a Redirect

You can also edit a redirect using the [projects_target_redirect_partial_update](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/references/mrt-admin?meta=projects_target_redirect_partial_update) API endpoint.

To edit the settings for an existing redirect using Runtime Admin:

1.  Go to a project’s Overview page.
2.  Click the name of the environment that contains the redirect that you want to edit.
3.  Click **URL Redirects** from the left navigation.
4.  Click the ellipsis button (...) next to the redirect.
5.  Click **Edit**.
6.  Update the settings.
7.  Click **Update Redirect**.

### Delete a Redirect

You can also delete a redirect using the [projects_target_redirect_destroy](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/references/mrt-admin?meta=projects_target_redirect_destroy) API endpoint.

To delete a redirect using Runtime Admin:

1.  Go to a project’s Overview page.
2.  Click the name of the environment that contains the redirect that you want to delete.
3.  Click **URL Redirects** from the left navigation.
4.  Click the ellipsis button (...) next to the redirect.
5.  Click **Delete**.
6.  Click **Yes, Delete Redirect**.

### Troubleshooting Redirects

If a redirect isn’t working as expected, try these troubleshooting steps:

- [Clear your browser cache](https://support.google.com/accounts/answer/32050?co=GENIE.Platform%3DDesktop&hl=en) because redirects are cached.
- Verify that you’re viewing the settings for the correct environment.
- Edit the redirect and verify that the correct values are entered in the **Redirect From** and **Redirect To** fields.

### Technical Limitations with Redirects

Redirects have the following technical limitations:

- Each environment can have a maximum of 10,000 redirects.
- Each environment has its own set of redirects. It is your responsibility to keep them in sync using cloning.
- The redirects feature supports simple redirects from one path to another. For complex redirects with conditionals use Express.js' [redirects support](http://expressjs.com/en/api.html#res.redirect) in `ssr.js`.
- Redirects created with the Runtime Admin tool or the Managed Runtime API are not run on local development environments.
- Redirects are not triggered by page transitions in the PWA Kit application; they can only be triggered by an HTTP request.
- To load a redirect in the context of a storefront, use the managed endpoint `/mobify/redirects/$path`.

## Users

Here’s how to manage your users.

### Add a User

To add a user to a project:

1.  Go to a project’s Overview page.
2.  Click **Users & Permissions** from the left navigation.
3.  Click **New User**.
4.  Enter the user’s email address. (Make sure that the user is part of your organization and has either one of the following roles in Account Manager: **Managed Runtime User** or **Managed Runtime Admin**.)
5.  Select a role.
6.  Click **Add User**.

![Associated screenshot](https://developer.salesforce.com/docs/media/pwa-kit-managed-runtime/runtime-admin-2.png)

### Change a User’s Role

To change a user’s role:

1.  Go to a project’s Overview page.
2.  Click **Users & Permissions** from the left navigation.
3.  Click the **...** button next to the user’s name.
4.  Click **Edit**.
5.  Select a role.
6.  Click the popup menu that appears.
7.  Select a new role.
8.  Click **Save**.

![Associated screenshot](https://developer.salesforce.com/docs/media/pwa-kit-managed-runtime/runtime-admin-3.png)

For a list of user abilities associated with each role, see the [Managed Runtime Overview](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/mrt-overview.md).

### Remove a User

To remove a user from a project:

1.  Go to a project’s Overview page.
2.  Click **Users & Permissions** from the left navigation.
3.  Click the **...** button next to the user’s name.
4.  Click **Remove**.
5.  Click **Yes, Remove User**.

![Associated screenshot](https://developer.salesforce.com/docs/media/pwa-kit-managed-runtime/runtime-admin-4.png)
