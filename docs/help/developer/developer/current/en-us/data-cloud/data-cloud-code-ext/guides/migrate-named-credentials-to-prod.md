---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8cec5b12662feaed665d2af5e44e6d41aeee690e1adfcf9807463baf6691309a
title: Configure Named Credentials in Production for Code Extension Callouts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-code-ext/guides/migrate-named-credentials-to-prod.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/migrate-named-credentials-to-prod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be6625124194c9cd88d351a95c1ce404d67fdd4a322fe7c223519fa5012a4f2b
products:
  - Data 360
---
# Configure Named Credentials in Production for Code Extension Callouts

If a code extension makes an external callout, deploy the named credential metadata from sandbox to production, or create matching metadata manually in production. Then, complete the production setup to populate authentication values and grant run-time access so that the code extension can call external services.

For each `callout:{NAMED_CREDENTIAL_NAME}` reference in the code, production must contain a named credential with the same name and a named principal that the Platform Integration User can access. Salesforce uses this principal to authenticate code extension callouts to an external HTTPS service.

**note:** A code extension run in production fails if the named credential is missing or disabled for callouts, the external credential has no configured principal, or the Platform Integration User can't access the principal.

| Edition Table |
| :---- |
| Available in: **Developer**, **Enterprise**, **Performance**, and **Unlimited** Editions. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=sf.c360_a_dc_editions.htm&type=5). |

| User Permissions Needed | Permission |
| :---- | :---- |
| To deploy named credentials and external credentials | Manage Named Credentials or Customize Applications |
| To enable an external credential principal on a permission set | Manage Profiles and Permission Sets |
| To assign the permission set to the Platform Integration User | Author Apex and Assign Permission Sets |

## Prerequisites

- Migrate the code extension from sandbox to production. See [Migrate Code Extension from Sandbox to Production by Using a DevOps Data Kit](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/migrate-code-to-prod.md) or [Migrate Custom Function from Sandbox to Production by Using a DevOps Data Kit](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/function/migrate-custom-function-to-production.md).
- Identify every `callout:{NAMED_CREDENTIAL_NAME}` reference in the migrated code.
- Get the production host (base URL) of the external service and the authentication details it requires, such as credentials, certificates, or OAuth configuration.

## Add Named Credential Metadata to Production

Get matching metadata into production in one of two ways: deploy it from sandbox (recommended), or create it manually if you can't deploy.

### Deploy Named Credential Metadata

After you validate the callouts in sandbox, deploy the named credential metadata from sandbox to production. For each callout, make sure production has a named credential whose name matches the code reference.

1. Retrieve these metadata components for each callout from sandbox and deploy them to production by using Salesforce CLI, Metadata API, or a change set:

    - Named credential
    - External credential
    - External auth identity provider, if the external credential uses the OAuth 2.0 browser flow
    - Custom permission set in which the external credential principal is enabled under **External Credential Principal Access**

    For supported metadata components and packaging behavior, see [Package Named Credentials](https://developer.salesforce.com/docs/platform/named-credentials/guide/nc-package-credentials.html). The [Named Credentials Packaging Guide](https://developer.salesforce.com/docs/platform/named-credentials/guide/nc-packaging-dev-guide.html) describes second-generation packaging and unlocked-package promotion.

2. In production, confirm that the name of the named credential matches the name in your code and that **Enabled for Callouts** is selected.

### Create Named Credential Metadata Manually

If you can't deploy the named credential metadata, create the matching metadata in production. Set up the external credential, named principal, named credential, and custom permission set by using the name referenced in your code.

For the complete setup procedure, see [Set Up Named Credentials for External Callouts in Code Extension](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/set-up-external-callouts.md).

## Complete Production Setup

After the named credential metadata is available in production:

1. Populate the production authentication values. See [Populate External Credential Principals](https://developer.salesforce.com/docs/platform/named-credentials/guide/nc-populate-external-credentials.html).

2. If the external service uses a different host in production, update the URL in the named credential, but leave the name unchanged. See [Create or Edit a Named Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_named_credential.htm&type=5).

3. In the custom permission set, enable the principal under **External Credential Principal Access**. Leave **Session Activation Required** off. See [Enable External Credential Principals](https://help.salesforce.com/s/articleView?id=xcloud.nc_enable_ext_cred_principal.htm&type=5).

4. Confirm that the permission set assigned to the Platform Integration User grants the permissions required for the authentication protocol on the User External Credentials object. See [Enable User External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_user_external_credentials.htm&type=5) and [Permission Concepts for User External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_user_external_credentials_permissions.htm&type=5).

5. If the external credential uses the OAuth 2.0 browser flow, associate the external auth identity provider with the external credential and authenticate the named principal in production. A Salesforce admin authenticates once for the org. See [Create or Edit an OAuth External Credential with the Browser Flow](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_oath_browser_ext_cred.htm&type=5).

6. Assign the permission set to the Platform Integration User by using Anonymous Apex. See [Set Up Named Credentials for External Callouts in Code Extension](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/set-up-external-callouts.md).

## Verify the Production Callout

Before you run the migrated code in production, confirm these settings:

- The name of the named credential matches the callout reference in your code, and **Enabled for Callouts** is selected.
- The external credential uses a named principal, and its production authentication values are populated.
- Any required external auth identity provider or signing certificate is configured.
- For the OAuth 2.0 browser flow, the named principal is authenticated in production.
- The permission set assigned to the Platform Integration User grants the permissions required for the authentication protocol on the User External Credentials object.

## See Also

- [Set Up Named Credentials for External Callouts in Code Extension](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/set-up-external-callouts.md)
- [Migrate Custom Script to Production](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/migrate-code-to-prod.md)
- [Migrate Custom Function to Production](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/function/migrate-custom-function-to-production.md)
- [Call External Services in Code Extension Scripts](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/use-external-callout-in-custom-script.md)
- [Call External Services in Code Extension Functions](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/function/use-external-callout-in-custom-function.md)
- [Create or Edit a Named Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_named_credential.htm&type=5)
- [Create or Edit an External Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_external_credential.htm&type=5)
- [Enable External Credential Principals](https://help.salesforce.com/s/articleView?id=xcloud.nc_enable_ext_cred_principal.htm&type=5)
- [Package Named Credentials](https://developer.salesforce.com/docs/platform/named-credentials/guide/nc-package-credentials.html)
- [Populate External Credential Principals](https://developer.salesforce.com/docs/platform/named-credentials/guide/nc-populate-external-credentials.html)
- [Considerations for Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_considerations.htm&type=5)
