---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e5bf5d43b6cfbfaf3003d2704a897bdc3983d3e4f893f0fdcce33e8d81af769
title: Create Storefront Next with SCAPI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfnext/guides/sfnext-scapi-create-storefront.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-scapi-create-storefront.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b3725469fcd749f9fb4c81d282152d03ef60ee73c0a86024f3c6f8b47d11b95
products:
  - B2C Commerce
---
# Create Storefront Next with SCAPI

Use the B2C Commerce API (SCAPI) to automate the end-to-end storefront development workflow. The SCAPI Account Manager-based authorization is suitable for automation with a bot user. Create a Storefront Next storefront, generate code locally, and upload and deploy a bundle to a Managed Runtime (MRT) environment. A storefront created with SCAPI appears in Business Manager. The creation process provisions the Account Manager API client, the Shopper Login and API Access Service (SLAS) client, an MRT project and environment, and configures eCDN.

## Prerequisites

- A B2C Commerce instance and a site for the storefront.
- Permissions to create storefronts in Business Manager, plus the Managed Runtime User or Managed Runtime Admin role in Account Manager.
- The `curl` command-line tool.
- An Account Manager API client with access to the target B2C Commerce instance and specific scopes.

## 1. Configure SCAPI Authorization

Accessing each storefront API family requires OAuth2 authorization and setting up specific scopes in Account Manager.

1. Ask an administrator with the API Administrator role in Account Manager to create an Account Manager API client with the scopes required to access the storefront APIs. See [Authorization for SCAPI Admin APIs](https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-admin-apis.html). Use these scopes for each API family in the allowed scopes section. By default, each scope grants read-only access if you don't specify `.rw` in the scope name. Append `.rw` to grant read and write access.

   - `sfcc.storefront.storefronts[.rw]`: Access to storefronts. Grant write access for creating, editing, and deleting a storefront.
   - `sfcc.storefront.environments[.rw]`: Access to environments and environment variables. Grant write access for creating and deleting environments, editing environment settings, and creating, editing, and deleting environment variables.
   - `sfcc.storefront.deployments[.rw]`: Access to deployments. Grant write access for uploading bundles and deploying them.

2. Set shell variables for your Account Manager client and B2C Commerce instance. Replace the placeholder values from your B2C Commerce instance. The realm ID and instance ID form the tenant scope, for example, `zzte_053`. To find these values, see [Base URL and Request Formation](https://developer.salesforce.com/docs/commerce/commerce-api/guides/base-url.md).

   ```bash
   export "SFCC_OAUTH_CLIENT_ID=your-account-manager-client-id"
   export "SFCC_OAUTH_CLIENT_SECRET=your-account-manager-client-secret"
   export "SFCC_CREDENTIALS=${SFCC_OAUTH_CLIENT_ID}:${SFCC_OAUTH_CLIENT_SECRET}"
   export "SFCC_REALM_ID=b2c_realm"
   export "SFCC_INSTANCE_ID=b2c-instance-id"
   export "SFCC_OAUTH_SCOPES=list of scopes separated by space"
   ```

3. Request an access token for OAuth2 authorization from Account Manager. This curl command calls the access token endpoint and passes the Account Manager client ID values and the B2C Commerce instance values. The access token request includes the Salesforce Commerce API tenant scope for your B2C Commerce instance and the storefront API scopes.

   ```bash
   curl "https://account.demandware.com/dwsso/oauth2/access_token" \
   --request 'POST' \
   --user "$SFCC_CREDENTIALS" \
   --header 'Content-Type: application/x-www-form-urlencoded' \
   --data "grant_type=client_credentials" \
   --data-urlencode "scope=SALESFORCE_COMMERCE_API:${SFCC_REALM_ID}_${SFCC_INSTANCE_ID} $SFCC_OAUTH_SCOPES"
   ```

The response returns the access token in the `"access_token"` field.

4. Store the returned token in a shell variable to use in the next SCAPI requests.

```
export SCAPI_TOKEN='Insert_Access_Token'
```

## 2. Create the Storefront with SCAPI

1. Create the Storefront Next storefront. Replace the placeholder values with valid values for your B2C Commerce instance: `{shortCode}`, and `{organizationId}`. Replace `My-Storefront` with the storefront name. The organization ID has the format `f_ecom_{realm}_{instance}`. This endpoint creates a storefront with the default Retail Next (fashion) template.

   ```bash
   curl "https://{shortCode}.api.commercecloud.salesforce.com/storefront/storefronts/v1/organizations/{organizationId}/storefronts" \
   -X POST \
   -H "Authorization: Bearer $SCAPI_TOKEN" \
   -H "content-type: application/json" \
   -d '{
   "storefrontName": "My-Storefront",
   "type": "storefront_next",
   "sites": [
      "MarketStreet"
    ]
   }'
   ```

2. The create request is asynchronous and returns HTTP `202 Accepted`. The response contains the storefront ID in the `"storefrontId"` field and the setup status in the `"setupStatus"` field, among other things. This response shows an example.

```
{"setupStatus":"in_progress","sites":["MarketStreet"],"storefrontId":"my-storefront-70593e","storefrontName":"My-Storefront","type":"storefront_next"}
```

3. Save the returned storefront ID in a shell variable to use for the next call.

```
export STOREFRONT_ID='returned-storefront-ID'
```

4. Storefront setup can take up to 30 minutes. Poll the storefront to check its status. The status is returned in the `"setupStatus"` field. Keep polling until setup completes. If setup completes successfully, the status field is `"setupStatus":"success"`. Use this request to get the storefront status. Replace `{storefrontId}` with the storefront ID that the create request returned.

```
curl "https://{shortCode}.api.commercecloud.salesforce.com/storefront/storefronts/v1/organizations/{organizationId}/storefronts/{storefrontId}" \
  -X GET \
  -H "Authorization: Bearer $SCAPI_TOKEN"
```

This response shows an example status that the request returns while the storefront is still in progress.

```
{"creationDate":"2026-10-07T15:38:07.884Z","lastModified":"2026-10-07T15:38:09.084Z","setupStatus":"in_progress","sites":["MarketStreet"],"storefrontId":"my-storefront-70593e","storefrontName":"My-Storefront","type":"storefront_next"}
```

After the storefront is created, it appears in Business Manager, in **Administration > Storefronts**.

## (Optional) Get the Environment File from Business Manager

The `.env` file contains B2C Commerce instance information, Managed Runtime project and environment IDs, and auto-generated API client resources, including the SLAS client ID, which is used to access B2C Commerce Shopper Login APIs. Download the `.env` file from Business Manager.

**note:** Instead of downloading and copying the contents of the `.env` file, replace the values in the generated storefront `.env` file in the next step.

1. Log in to Business Manager. In the App Launcher, go to **Administration > Storefronts**, and click your newly created storefront.
2. On the storefront detail page, click **Download .env** to download the `.env` file.

## 3. Build the Local Storefront Code

1. In a directory where you keep local storefront projects, run the Storefront Next generator. Replace `My-Storefront` with the storefront name you chose in the create request. The storefront name is different than the storefront ID that the create request returns.

   ```bash
   pnpm dlx @salesforce/storefront-next-dev create-storefront -n My-Storefront --defaults
   ```

   After the command completes, a new folder is created for the storefront.

2. If you downloaded the `.env` file from Business Manager:

   - Open the `.env` file and copy its contents.
   - In your storefront folder, open the `.env` file and replace its contents with the copied contents.

3. If you didn't download the `.env` file from Business Manager, replace the values in the generated storefront `.env` file. To create a SLAS client, use the B2C CLI. See [SLAS Commands](https://salesforcecommercecloud.github.io/b2c-developer-tooling/cli/slas.html) in the _Agentic B2C Developer Toolkit_.

4. Change to the project directory and install its dependencies, then run a build.

   ```bash
   cd My-Storefront
   pnpm install
   pnpm run build
   ```

## 4. Upload and Deploy the Bundle with SCAPI

To upload and deploy a bundle to an environment, see [Deploy Using SCAPI Authorization](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-push-mrt-auto.md#deploy-using-scapi-authorization).

## Next Steps

- To configure a custom domain and prepare a production launch, see [Launch Your Storefront Next](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-mrt-launch-storefront.md).
- To learn more about the API families used in this walkthrough, see [Automate Storefront Administration with APIs](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/sfnext-mrt-api.md).
