---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bfe711af6fee52d4d5bdc3e9565db198adcc47b0a472103794db295ef8c6829
title: Package Named Credentials
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/named-credentials/guides/nc-package-credentials.md
canonical_url: https://developer.salesforce.com/docs/platform/named-credentials/guide/nc-package-credentials.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c67dcf9e3827c9732bae05d57790e189acd8bc4ff474e4edde0387ee5df28197
products:
  - Security
---
# Package Named Credentials

A named credential specifies the URL of a callout endpoint and its required authentication parameters in one definition. Using named credentials abstracts away the details of authentication protocols like OAuth and simplifies code for Apex developers.

To create a named credential that matches the requirements of your authentication system, see [Create or Edit an External Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_external_credential.htm) and [Create or Edit a Named Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_named_credential.htm). After you create a named credential, refer to these steps to package it, distribute it across your orgs, and populate access tokens.

## Retrieve and Package Named Credential Metadata from the Salesforce Org

This guide assumes that your development environment is configured to use second-generation managed packaging (managed 2GP). For more information, see [Before You Create Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_before.htm).

After your development environment is configured, retrieve the metadata for the named credential from your source org and package it to distribute it across orgs. A managed 2GP package can only be created through the Salesforce DX command-line interface (SFDX CLI).

To get started, follow the steps in [Workflow for Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_workflow.htm). Include these components in the package that you create.

- [Named Credential](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/packaging_packageable_components.htm#mdc_named_credential)
- [External Credential](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/packaging_packageable_components.htm#mdc_external_credential)
- [External Auth Identity Provider](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/packaging_packageable_components.htm#mdc_external_auth_identity_provider) if the external credential uses the OAuth 2.0 browser flow
- [Permission set](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/packaging_packageable_components.htm#mdc_permission_set) that grants access to the external credential’s principal

**warning:** External credential certificates and access tokens aren’t packageable. For more information, see the [Populate External Credential Principals](https://developer.salesforce.com/docs/platform/named-credentials/guide/nc-populate-external-credentials.md) section.

## Install the Package in the Target Org

To deploy your named credential to the target org, install the package that you created.

To use a URL to install your package, follow the steps in [Use a URL to Install a Second-Generation Managed Package](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_install_pkg_ui.htm). For more information about non-default installations, pre-installation steps, and post-installation steps, see [Install a Managed Package](https://help.salesforce.com/s/articleView?id=xcloud.distribution_installing_packages.htm).

Or to install the package using the CLI, see [Use the CLI to Install a Second-Generation Managed Package](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_install_pkg_cli.htm).

You can view the components that the package installed from the Installed Packages page in Salesforce Setup. For more information, see [View Installed Package Details](https://help.salesforce.com/s/articleView?id=xcloud.distribution_package_detail.htm).

## Considerations for Packaging and Installing Named Credentials

- When you package the permission set that grants access to the external credential’s principal, the package also includes that permission set’s setup entity access settings. When the package is installed, these settings are created in the target org.
- Named credentials aren’t automatically added to packages. If you package an external data source or Apex code that specifies a named credential as a callout endpoint, add the named credential to the package. Alternatively, make sure that the subscriber org has a valid named credential with the same name.
  - For managed packages, the subscriber must add the package’s namespace to a named credential’s list of allowed namespaces to enable callouts. This action isn’t necessary if the named credential is installed as part of the same package.
  - If you have multiple orgs, you can create a named credential with the same name but with a different endpoint URL in each org. You can then package and deploy—on all the orgs—one callout definition that references the shared name of those named credentials. For example, the named credential in each org can have a different endpoint URL to accommodate differences in development and production environments. If an Apex callout specifies the shared name of those named credentials, the Apex class that defines the callout can be packaged and deployed on all those orgs without programmatically checking the environment.

## Understanding Developer and Subscriber Control When Packaging and Installing Named Credentials

**Developer Control (Default)**
Starting in February 2026, to improve security, named credentials added to a managed package default to developer control. This means that after a package is installed, the subscriber (customer) can’t edit the named credential's settings, such as the URL or authentication parameters. This ensures that the integration remains consistent with the ISV's design and prevents unauthorized modifications.

**Subscriber Control (Optional)**
In some scenarios, you may need to allow the subscriber to modify the named credential after package installation. Common use cases include:

- **Custom Domains**—Your integration connects to a service where every customer has a unique subdomain (for example, `https://my-company.external-service.com`). The subscriber must update the URL to match their specific instance.
- **On-Premises Gateways**—The subscriber hosts the integration endpoint within their own network, which requires a custom URL that you can’t know at packaging time.

This example demonstrates how to use cURL to update a named credential to allow the subscriber to edit that credential. This code adds a `ManagedByNamespace` parameter with a subscriber mode value to an existing named credential.

```
curl --location --request PUT
'[https://your-instance.salesforce.com/services/data/v66.0/named-credentials/named-credential-setup/My_packaged_credential](https://your-instance.salesforce.com/services/data/v66.0/named-credentials/named-credential-setup/My_packaged_credential)
--header 'Authorization: Bearer 00D...' \
--header 'Content-Type: application/json' \
--data-raw ''{
  "calloutOptions": {
    "allowMergeFieldsInBody": false,
    "allowMergeFieldsInHeader": false,
    "generateAuthorizationHeader": true
  },
  "calloutUrl": "https://login.salesforce.com",
  "customHeaders": [],
  "developerName": "My_packaged_credential",
  "externalCredentials": [
    {
      "developerName": "noauth"
    }
  ],
  "masterLabel": "My_packaged_credential",
  "parameters": [
    {
      "parameterName": "ManagedByNamespace",
      "parameterType": "ManagedByNamespace",
      "parameterValue": "[\"SubscriberMode\"]"
    }
  ],
  "type": "SecuredEndpoint"
}
```
