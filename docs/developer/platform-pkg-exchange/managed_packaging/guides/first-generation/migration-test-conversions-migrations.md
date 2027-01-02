---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93542f832b395553c37a735b5840697bc6c473abfc3aba3e3f50c5fc7bc5e9b3
title: Test Converted Packages and Subscriber Migrations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/migration-test-conversions-migrations.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/migration-test-conversions-migrations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a79ab7b802bbadf0bf6380b2221c771846ef5bbf6181be2e67f489abe8acff75
products:
  - AppExchange
---

# Test Converted Packages and Subscriber Migrations

When you complete your move to 2GP development, you can no longer create any new major or minor 1GP versions of that package. Before you make this transition, it’s critical that you thoroughly test packages converted to 2GP and the migration of subscribers to 2GP.

Test these scenarios before you complete the move to 2GP.

- Create 2GP-converted versions for the minimum number of packages necessary to migrate subscribers to 2GP.
- In test orgs, install the 2GP-converted package versions. Then, test the converted packages thoroughly.
- We also recommend that you create new package versions using 2GP for testing. These 2GP versions are permanently beta and can’t be promoted to the released state. To create a package version using 2GP at this phase, first [retrieve the package metadata](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_package_version_retrieve.html) for a 2GP package version that was converted from 1GP and promoted to the released state. In your project configuration file (`sfdx-project.json`), add the retrieved package metadata, and in the `ancestorId` field, specify the 2GP package version that was converted from 1GP and promoted to the released state. Use this project configuration file to [create the permanently beta 2GP version](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_package_version_create.html).
- Install the corresponding 1GP versions of your packages in your test orgs. Then, migrate these test orgs to 2GP using both manual installs and push upgrades.
- When you’re comfortable with converting packages and testing migrations, we recommend that you migrate a significant portion of subscribers before completing your move to 2GP package development. After you complete your move to 2GP, any unmigrated subscribers must migrate to 2GP to continue receiving version updates.
