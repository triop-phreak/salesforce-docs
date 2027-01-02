---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5dc96ebf368dcfa13a9a1bc598bab871f70bdf21a238c91dfe38a9ac1aa88d0b
title: Complete the Move to 2GP Package Development
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/migration-move-to-2gp-workflow.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/migration-move-to-2gp-workflow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15d4c68c8bbac84fb4864aa6c74391ce2dde483ab066d9310f12f9e3436ca85d
products:
  - AppExchange
---

# Complete the Move to 2GP Package Development

To fully transition to 2GP package development, you retrieve the source files for your package’s latest converted version. Then, you confirm in Setup for your packaging org that you’re ready to develop and distribute your package solely using 2GP packaging.

**note:** You can complete the move to 2GP from your AI coding client. See [Salesforce AI Skills for Managed Packages](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/dev2gp_managed_packaging_ai_skills.html) for more information.

## Before You Begin

**important:** Before you complete your move to 2GP package development, it’s critical that you thoroughly test package conversions and subscriber migrations first. See [Test Converted Packages and Subscriber Migrations](https://developer.salesforce.com/docs/platform/pkg1-dev/guide/migration-test-conversions-migrations.md).

1.  To retrieve the source files for your package’s latest converted version, run the `sf package version retrieve` CLI command. This example retrieves the package metadata for a converted subscriber package version ID into `my-folder/` within a Salesforce DX project directory:

    ```nolang
    sf package version retrieve  --package 04tXXX --output-dir my-folder –-target-dev-hub devhub@example.com
    ```

2.  Open the new `sfdx-project.json` file and update the versionName, versionNumber, and ancestorVersion.

3.  From Setup in the packaging org, enter `Package Manager` in the Quick Find box, and then select **Package Manager**.

4.  Click the package that you want to move to 2GP development.

5.  On the package’s detail page, click **Move to 2GP**.

    ![The Move to 2GP button on a package's detail page](https://developer.salesforce.com/media/pkg1_dev/migration_move_to_2gp.png)

6.  Carefully review and acknowledge the statements in the Move to Second-Generation Managed Packaging window, then click **Proceed**.

    ![The statements to acknowledge before you proceed with moving to 2GP.](https://developer.salesforce.com/media/pkg1_dev/migration_move_to_2gp_modal.png)

## Next Steps

After you click **Proceed**, you can no longer create new major or minor versions in the packaging org. To innovate on the package using 2GP, you create new package versions using the `sf package version create` CLI command.

You can continue to create 1GP patch versions for versions prior to moving to 2GP development. For example, if you moved package version 6.0.0 to 2GP development, you can create patch version 5.0.1 or 4.1.1 using 1GP, but you can’t create patch version 6.0.1 or later using 1GP.

If a subscriber has installed the version that was moved to 2GP, the subscriber must be migrated to the 2GP version of the package. You create all future patch versions and fixes on 2GP.
