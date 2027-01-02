---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 272f9af310b10cd8341ea3fc18b9479906335680917b738b8e7ac1a8699583bc
title: Convert Your Managed 1GP Package to 2GP
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/migration-conversion-workflow.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/migration-conversion-workflow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e94a9e074e71cabc24e6d633995ea1229af6dfd6ba2e3350a36974b767d9c9da
products:
  - AppExchange
---

# Convert Your Managed 1GP Package to 2GP

Before you convert your managed 1GP package version, ensure your development environment is set up.

**note:** You can convert your 1GP package version to 2GP from your AI coding client. See [Salesforce AI Skills for Managed Packages](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/dev2gp_managed_packaging_ai_skills.html) for more information.

## Before You Begin

You need the latest version of Salesforce CLI installed, and the [Dev Hub and second-generation managed packaging](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_pkg_enable_devhub.htm) enabled in your PBO (Partner Business Org).

**note:** After you convert a package, it’s associated with your Dev Hub org. You can’t transfer the converted package to another Dev Hub org, and the association between the Dev Hub org and your package can’t be changed. This means any subsequent conversions you initiate for this package must be associated with the Dev Hub org you specify the first time you convert a particular package.

Package Conversion Steps

1.  Run `sf update` to ensure you have the latest Salesforce CLI.

2.  From your command line, navigate to the directory in which you plan to create your Salesforce DX project directory.

3.  Create a Salesforce DX project. For example: `sf project generate --name myconvertedpkg`.

4.  Authorize to your Dev Hub org.

    `sf org login web --set-default-dev-hub`

5.  Link the namespace of your managed 1GP to the Dev Hub in your Partner Business Org (PBO).


    1.  Log in to your Dev Hub org.

    2.  Follow the steps listed in [Link a Namespace to a Dev Hub Org](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_reg_namespace.htm).

6.  If your package depends on standard value sets, create a seed metadata file. Then in step 7, when you run `sf package convert`, include the `—-seed-metadata` flag.

    For details on setting up a seed metadata file, see [Picklist Value Errors](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/migration_troubleshoot_errors.htm).

7.  If your package has tests that depend on unpackaged metadata, add an unpackaged metadata directory to your `sfdx-project.json` file. To learn more about `sfdx-project.json` file, see [Project Configuration File for a Second-Generation Managed Package](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev2gp_config_file.htm).

    Example:

    ```nolang
    "packageDirectories": [
        {
            "path": "force-app",
            "package": "TV_unl",
            "versionName": "ver 2.1",
            "default": true,
            "unpackagedMetadata": {
                "path": "my-unpackaged-directory"
             }
        },
    ]

    ```

8.  From the command line, navigate to the directory on your computer that contains your Salesforce DX project, then convert your package.

    Example:

    ```nolang
    sf package convert --installation-key mdpTest --package 033xxx --wait 20
    ```

    To locate your 033 package ID, log in to your 1GP packaging org. From Setup, enter `Package Manager` in the Quick Find box, and then select **Package Manager**. Select the name of your managed package. After you navigate to the Package Detail page, inspect the URL in your browser’s address bar. The 15-character string in the URL that begins with 033 is your package ID.

    If the package version you're converting is a patch version, you must include the `--patch-version` flag when you run the `package convert` command. Package versions follow a major.minor.patch.build number format. Any package version number that contains a non-zero patch number is a patch version. For example, 1.1.2 is a patch version, but 1.1.0 isn’t.

    Before converting a patch version you must first convert the major.minor version of that package. Using the above example, you must convert package version 1.1.0 before converting patch version 1.1.2.

## Next Steps

What’s an Installation Key?

In the CLI command shown in step 7, an installation key with the value of `mpdTest` is specified. An installation key is a security key. By including this flag with the package conversion command, you’re setting a password and requiring that password whenever anyone installs the converted 2GP package. If you prefer not to require an installation key, specify `--installation-key-bypass` when you convert your package.

Congrats, Your Package is Converted

After you’ve completed steps 1-7, your 1GP package is converted to 2GP. You can test your package in a scratch org.

The converted package is a beta version. Before you migrate the package you must promote it to a managed-released version. See [Get Ready to Promote and Release a Second-Generation Managed Package Version](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_get_ready_promote.htm) for details.

**note:** In a scratch org, you don’t need to promote the package version to migrate it.

To promote a package version to released, you must use the `--code-coverage` flag when converting the package version. The package must also meet the code coverage requirements.

**note:** When you use the `--code-coverage` flag, you must have the required permission sets defined in the `sfdx-project.json` file, so that the Apex tests can run successfully. For more information, see the Permission Sets for Code Coverage section in [Troubleshoot Package Conversion Failures](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/migration-troubleshoot-errors.md).

If the source 1GP package version has passed the AgentExchange security review, then you don’t need to request a new security review for the 2GP-converted version. The 2GP-converted version inherits the listing readiness of the source 1GP package version. See [Listing Readiness for Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/security_review_listing_readiness.htm) in the _ISVforce Guide_ for more information.

Keep in mind that after you migrate subscribers to 2GP, all future upgrades to that package version for that subscriber must use a 2GP package version.

To fully transition your package development from your 1GP packaging org to a 2GP, CLI-based development model, see [Complete the Move to 2GP Package Development](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/migration-move-to-2gp-workflow.md).

- **[View Details about Your Converted 2GP Package](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/migration-view-conversion-details.md)**


    So you’ve converted your 1GP package to a 2GP package. You can use one of two Salesforce CLI commands to retrieve details about your 2GP packages.

- **[Specify Dependencies on Unpackageable Metadata](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/migration-unpackageable-md.md)**


    It’s possible that the managed 1GP package you’re converting includes tests or references to unpackageable metadata.

- **[Test Your Converted Managed 2GP Package](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/migration-testing.md)**


    Before you migrate your first subscribers, we strongly recommend you install your newly converted managed 2GP package into a new scratch org and test its functionality. If you prefer, you can also install the converted package in a sandbox, or developer edition org.
