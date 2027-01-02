---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f0d67599797e6962a0a6cdab8a85d5bfcfb1da3f2173418637b0a5e1e95a90f
title: Migrate Your Subscribers from 1GP to 2GP
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/migration-pkg-migration-workflow.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/migration-pkg-migration-workflow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0854ab7f4f6c8d2f2d245537542c1f47244f51f40bdcc4e5d3b5a4dea29c5a4e
products:
  - AppExchange
---

# Migrate Your Subscribers from 1GP to 2GP

Are you ready to migrate your converted package? To migrate a package you install the converted 2GP package into a subscriber org that already has the managed 1GP package version installed. Package migration requires that the major and minor version of the subscriber's installed package, match the major and minor version of 2GP you’re installing.

After a package is migrated there’s no change to the metadata or customer data associated with the package.

If your package has dependencies on other packages, the order in which you migrate the base and dependent packages is important. For more details, see [Plan Your Package Migration](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/migration_planning.htm).

## Bulk Migrate Multiple Subscribers

To migrate multiple subscribers that all have the same package version installed, use the Salesforce CLI command to schedule a push upgrade and specify the `--migrate-to-2gp` flag. Remember the major.minor.patch version of the package you're migrating, must be identical to the major.minor.patch version installed in a subscriber org.

The subscriber package version ID (starts with 04t) that you specify when migrating a package version, must be the ID for the converted 2GP package version, not the ID for the original 1GP package version.

Example:

```nolang
sf package push-upgrade schedule --migrate-to-2gp --package 04txyz --start-time "2024-12-06T21:00:00" --org-file upgrade-orgs.csv
```

Push upgrades for package migrations have a daily limit. You can use push upgrades to migrate up to 100 subscriber orgs per day.

Before migrating customers using push upgrades, review these [best practices](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/push_upgrade_best_practices.htm). In particular, we strongly recommend that you work with your subscribers and follow a staggered approach, starting by migrating sandboxes first, before carrying out migrations in production.

## Manually Migrate One Subscriber

If you have subscribers who don't allow push upgrades to their org, they can manually upgrade to the 2GP package. Provide them with the package installation URL and they can migrate the package.

## Push Upgrade History and Org Migrations

From time to time, Salesforce migrates production orgs from one instance to another. If your Dev Hub org is scheduled for an org migration, it's crucial to back up your historical data related to push upgrades and 2GP migrations, as this data won't be retained post-migration.

## Monitor Your Subscriber Org Migrations

On a package’s detail page in Setup, you can monitor the count of subscriber orgs you’ve migrated from your 1GP package to the 2GP version of that package. In the 1GP to 2GP Subscriber Migration section, click **Refresh Subscriber Counts** to see how many subscriber sandbox or production orgs you’ve migrated to the 2GP package version. Additionally, the section displays migration and testing guidance, depending on how many subscriber orgs you’ve migrated.

![The subscriber migration charts for sandbox and production orgs.](https://developer.salesforce.com/media/pkg1_dev/packaging_subscriber_migration_count.png)
