---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8f6fdda4e56b0d732b89b6ebbac98731a24fef275902a59e79624272323bc95
title: Create a Beta Version of Your App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/build-first-gen-dx/sfdx-dev-build-man-pack-beta.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/sfdx-dev-build-man-pack-beta.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f2d3809cbda5f3fa313c51bac36b987e9156cf2c473197b7851402e2998454e
products:
  - AppExchange
---

# Create a Beta Version of Your App

Test your app in a scratch org, or share the app for evaluation by creating a beta version.

## Before You Begin

If you specified the package name when you converted source to metadata format, both the changed and new components are automatically added to the package. Including the package name in that stage of the process lets you take full advantage of end-to-end automation.

If, for some reason, you don’t want to include new components, you have two choices. You can omit the package name when you convert source or remove components from the package in the Salesforce UI before you create the package version.

Create the beta version of a managed package by running the commands against your packaging org, not the Dev Hub org.

1.  Ensure that you’ve authorized the packaging org.

    ```nolang
    sf org login web --set-default me@example.com
    ```

2.  Create the beta version of the package.

    ```nolang
    sf package1 version create --package-id package_id --name package_version_name
    ```

    You can get the package ID on the package detail page in the packaging org. If you want to protect the package with an installation key, add it now or when you create the released version of your package. The `--installation-key` supplied from the CLI is equivalent to the Password field that you see when working with packages through the Salesforce user interface. When you include a value for `--installation-key`, you or a subscriber must supply the key before you can install the package in a target org.

## Next Steps

You’re now ready to create a scratch org and install the package there for testing. By default, the `create` command generates a beta version of your managed package.

Later, when you’re ready to create the Managed - Released version of your package, include the `-m` (`--managed-released true`) parameter.

**note:** After you create a managed-released version of your package, many properties of the components added to the package are no longer editable. Refer to the _First-Generation Managed Packaging Developer Guide_ to understand the differences between beta and managed-released versions of your package.

**See Also**

- [_Salesforce CLI Command Reference_](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference)
