---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87794c5aa22c2b05a2fcb8884ed840691cc4637861d40123717c92ce9a9710cf
title: Launch Your Storefront Next
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-mrt-launch-storefront.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-mrt-launch-storefront.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 858d13a9990e247451f08b4e53a185906a5a7ee0b07e721cce1e3a9afe796c4d
products:
  - B2C Commerce
---
# Launch Your Storefront Next

Launch your new storefront and make it accessible from its official, public web address.

Before running the commands, replace any placeholders with actual values.

## Before You Begin

- To perform administrative tasks, you must have one of these roles and permissions:

  - Managed Runtime roles: **Managed Runtime User** or **Managed Runtime Admin**. To request access, contact your B2C Commerce administrator and ask them to add one of these roles to your account in Account Manager.
  - Business Administrator role in Account Manager or a role for the Business Manager Module and Organization context with read-write access to storefronts. See [Create a Role in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_roles.htm&type=5) in _Salesforce Help_.
  - **Project Developer** or **Project Admin** role on the Managed Runtime project. To request access, contact your B2C Commerce administrator and ask them to add one of these roles to your account for the project in Runtime Admin.

- To make requests to the [Managed Runtime API](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/references/mrt-admin?meta=Summary), you must include an API key in the HTTP request `Authorization` header with the value, `Bearer $API_KEY`. For all the sample requests provided, replace `$API_KEY` with your actual API key. To find your API key, log in to [Runtime Admin](https://runtime.commercecloud.com/) and go to the [Account Settings](https://runtime.commercecloud.com/account/settings) page.

  **important:** Treat your API key like a password because it allows scripts to complete operations on your behalf.

  Alternatively, use the [B2C CLI](https://salesforcecommercecloud.github.io/b2c-developer-tooling/cli/mrt.html) to make Managed Runtime API calls with your configured credentials.

- Have access to your DNS provider to create and update CNAME records, and access to your third-party CDN provider (as applicable). If you're using a vanity domain, see [Storefront Zone Creation](https://developer.salesforce.com/docs/commerce/commerce-api/guides/cdn-zones.md#storefront-zone-creation) for how to add an SSL certificate to your zone and configure the CNAME mapping, or [eCDN Automatic Certificates](https://developer.salesforce.com/docs/commerce/commerce-api/guides/cdn-zones-automatic-certs.md) to have eCDN manage the certificate for you.

- To make requests to the SCAPI CDN Zones API, you must have an API client with the `sfcc.cdn-zones` and `sfcc.cdn-zones.rw` OAuth scopes. See [Authorization for SCAPI Admin APIs](https://developer.salesforce.com/docs/commerce/commerce-api/guides/authorization-for-admin-apis.md) for steps on creating an API client and assigning scopes. Alternatively, use the [B2C CLI](https://salesforcecommercecloud.github.io/b2c-developer-tooling/cli/ecdn.html) to make eCDN API calls without constructing requests yourself.

## Launching an Environment

The launch process is the same for staging and production. The only difference is the domain name and Managed Runtime environment.

**warning:** We strongly recommend going through the launch process on a staging environment before running it on production. Complete these steps as soon as you start a Storefront Next project and at least two weeks before your launch date.

## 1. Import the Storefront to the Staging or Production Instance

Before you can launch the storefront in another instance, export it from the sandbox or development instance, and then import it to the staging or production instance. The storefront import creates an initial environment that you can deploy a bundle to from the sandbox or development instance.

The storefront itself must always be imported. No replication path exists for storefronts. How you move the storefront's associated data, such as sites, catalogs, and price books, depends on the target instance:

- **Staging**: Use site import/export to move both the storefront and its associated data.
- **Production**: Use site import/export for the storefront, but use replication to move its associated data.

**note:** You can only export, and therefore import, one storefront at a time. Repeat these steps for each storefront, if necessary.

1. Export the storefront from the sandbox or development instance. If you're launching to staging, also export its associated data, such as sites, catalogs, and price books. Follow the steps in [Site Import/Export to Copy Instances and Development Testing in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_using_site_import_export_to_copy_instances.htm&type=5) in _Salesforce Help_.
2. Import the exported archive file into the staging or production instance.

   - **Staging**: Import the archive in Business Manager, under **Administration > Site Development > Import & Export**.
   - **Production**: Business Manager doesn't offer storefront archives as an importable option in production. Instead, run the import with the [B2C CLI](https://salesforcecommercecloud.github.io/b2c-developer-tooling/cli/jobs.html) or the equivalent [SCAPI Job Execution API](https://developer.salesforce.com/docs/commerce/commerce-api/references/jobs?meta=Summary). To configure the B2C CLI for your production instance, see [Configuration](https://salesforcecommercecloud.github.io/b2c-developer-tooling/guide/configuration.html) in the Agentic B2C Developer Toolkit.

     ```bash
     b2c job import storefront-export.zip
     ```

     ```
     INFO: Importing storefront-export.zip to your-production-instance.demandware.net...
     INFO:   Status: finished (3s elapsed)
     INFO: Import completed: OK (duration: 0.4s)
     ```

   After the storefront import process finishes, the `sfcc-post-import-setup-storefront` job starts. For this instance, the job sets up an Account Manager API client, a SLAS client, a default environment, and an eCDN default domain. These configurations and environment are separate from the sandbox or development instance that the storefront was exported from. Next, the job deploys an initial bundle to the default environment, which sets up the environment and its environment variables.

   Use the B2C CLI to monitor the job's progress. First, find its execution ID:

   ```bash
   b2c job search
   ```

   ```
   INFO: Searching job executions on your-production-instance.demandware.net...
   INFO: Found 2 job execution(s) (showing 25)
   Execution ID  Job ID                                       Status   Start Time
   ────────────────────────────────────────────────────────────────────────────
   23539963      sfcc-post-import-setup-storefront            running  2026-09-01 14:31:45
   23539962      sfcc-site-archive-import                     OK       2026-09-01 14:31:44
   ```

   Then wait for it to complete:

   ```bash
   b2c job wait sfcc-post-import-setup-storefront 23539963
   ```

   ```
   INFO: Waiting for job sfcc-post-import-setup-storefront execution 23539963...
   INFO:   Status: running (3s elapsed)
   INFO:   Status: running (7s elapsed)
   INFO:   Status: OK (12s elapsed)
   ```

   If an error occurs during the job execution, check the job logs in **Administration > Operations > Jobs**. See [Managing Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_job_management.htm&type=5) in _Salesforce Help_.

3. If you're launching to production, replicate the storefront's associated data, such as sites, catalogs, and price books, from your staging or development instance. See [Granular Data Replication](https://help.salesforce.com/s/articleView?id=cc.b2c_granular_data_replications.htm&type=5) in _Salesforce Help_.
4. Deploy the storefront bundle to the staging or production environment. Then check whether any custom environment variables your storefront relies on are missing from that environment, and add them. See [Environment Variables](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-mrt-environment-vars.md).

## 2. Update the SLAS Client Redirect URI

If you're using a vanity domain, add that domain to the `redirectUri` array of the SLAS client used by the storefront. Otherwise, shopper login requests that redirect back to your vanity hostname are rejected. See the `redirectUri` array description in [Authorization for Shopper APIs](https://developer.salesforce.com/docs/commerce/commerce-api/guides/authorization-for-shopper-apis.md#json-data), and append the URI using the [B2C CLI](https://developer.salesforce.com/docs/commerce/commerce-api/guides/authorization-for-shopper-apis.md#slas-admin-ui-create-a-slas-client), the [SLAS Admin API](https://developer.salesforce.com/docs/commerce/commerce-api/guides/authorization-for-shopper-apis.md#advanced-slas-admin-api) or SLAS Admin UI.

## 3. Perform the Cutover

To move your storefront to staging or production, configure eCDN routing only for vanity domains or for new zones.

### Default Domain

Default domains and default zones don't require eCDN configuration. Environments created in Storefront Next are preconfigured with eCDN and a default domain, which is routed to the Managed Runtime domain.

**note:** On production instances, the default domain doesn't resolve because Salesforce blocks it from public traffic by default. To test your production environment before cutover, either remove the block temporarily or allow your corporate VPN's IP addresses instead. See [Default Domain Support for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_default_domain.htm&type=5) in _Salesforce Help_.

### Vanity Domain or New Zone

If you're using a vanity domain or a new zone:

1. Update your eCDN routing rules to route traffic to your Managed Runtime environment. For more information, see [Traffic Routing for PIG Instances with eCDN](https://developer.salesforce.com/docs/commerce/commerce-api/guide/ecdn-rules-for-phased-headless-rollout.html#traffic-routing-for-pig-instances-with-ecdn), or [configure MRT Routing Rules in Business Manager](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-mrt-routing-bm.md).
2. Update access control headers to allow only trusted traffic from eCDN to your MRT origin. That way, bots and crawlers can't access your MRT origin and negatively impact SEO.

To add a new access control header value for your vanity domain, use [Advanced Environment Settings](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/managed-runtime-administration.html#edit-environment-settings) in Runtime Admin or the [projects_target_access_control_header_create](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/references/mrt-admin?meta=projects_target_access_control_header_create) API, and use that value in the upsert API call in the next section.

**note:** Storefront Next environments support up to 4 access control headers, and the header that Salesforce configures for your default domain can't be deleted. Add a separate header value for each vanity domain instead of reusing or replacing the default one. See [Access Control Headers](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/managed-runtime-administration.html#access-control-headers).

#### Send the Access Control Header from eCDN to the MRT Origin

Use the [B2C CLI](https://developer.salesforce.com/docs/commerce/b2c-commerce/guides/b2c-developer-tooling.md) to set the header value configured in MRT:

```bash
# Required scopes: sfcc.cdn-zones, sfcc.cdn-zones.rw
export SFCC_CLIENT_ID='your-account-manager-client-id'
export SFCC_CLIENT_SECRET='your-account-manager-client-secret'
export SFCC_SHORTCODE='your-short-code'

npx @salesforce/b2c-cli ecdn zones list --tenant-id abcd_stg

npx @salesforce/b2c-cli ecdn origin-headers set \
  --tenant-id abcd_stg \
  --zone stg-abcd-example-com.cc-ecdn.net \
  --header-value 'example-header-value'
```

Alternatively, call [upsertOriginHeaderModification](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=upsertOriginHeaderModification):

```bash
curl  "https://$CODE.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/$ORG/zones/$ZONE/origin-header-modification/mrt" \
  --request 'PUT' \
  --header "Authorization: Bearer $TOKEN" \
  --header 'Content-Type: application/json' \
  --data '{ "headerValue" : "25pn5dec7f1c" }'
```

## 4. Finalize the Environment

1. If you're launching to production, mark the environment as `production`. Customers with a Signature Success Plan receive proactive site monitoring for environments marked as production. For more information, see the section on [environments](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-mrt-overview.md#environments) in [Managed Runtime Overview](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-mrt-overview.md).
2. Enable any additional eCDN configuration you want for the environment, such as HTTP/2 prioritization or TLS 1.3. See [HTTP/2 Prioritization](https://developer.salesforce.com/docs/commerce/commerce-api/guides/cdn-zones.md#http2-prioritization) and [TLS 1.3 Cipher Suites](https://developer.salesforce.com/docs/commerce/commerce-api/guides/cdn-zones-cipher-suite-types.md#tls-13-cipher-suites) in the CDN API guides.

## 5. Monitor the Site

Monitor the eCDN and MRT metrics in Log Center, in the [Metrics Dashboard](https://help.salesforce.com/s/articleView?id=cc.b2c_metrics_dashboard.htm&type=5). See [Embedded Content Delivery Network (eCDN) Metrics](https://help.salesforce.com/s/articleView?id=cc.b2c_metrics_ecdn.htm&type=5) and [Managed Runtime Metrics](https://help.salesforce.com/s/articleView?id=cc.b2c_metrics_managed_runtime.htm&type=5) in _Salesforce Help_.

After you confirm that the launch succeeded, lock down the production default domain to accept traffic only from your corporate VPN, so that public traffic flows only through your vanity hostname. Use an [access control rule](https://developer.salesforce.com/docs/commerce/commerce-api/guides/cdn-zones.md#ip-access-control) in the CDN API to allowlist your VPN's IP addresses on the zone that fronts the default domain.
