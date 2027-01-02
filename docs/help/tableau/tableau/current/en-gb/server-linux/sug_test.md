---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 39cc2e0de3f7bbdc1cdc43a8ea6001d108498fb4a3dbbdfb07327afc80be7f02
title: Test the Upgrade
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/sug_test.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/sug_test.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa4c29abba09a2bc354822f259065bccae6dccb456041c6c085a4804c7d062cd
description: Test a Tableau Server upgrade in a test environment.
---
[Skip to main content](#main-content)

# Test the Upgrade

The best way to learn what impact a Tableau Server upgrade will have to your current environment is to test it. Knowing how an upgrade will affect your users and your server helps you plan and communicate before the actual upgrade, ensuring that your users will not be caught by surprise.

If you have a Tableau Server test environment this is a great place to test out the upgrade.

We recommend the following sequence for testing a Tableau Server upgrade:

1. [Prepare a test environment](#create-test-environment)
2. [Upgrade the test environment](#upgrade-test-environment)
3. [Confirm that existing functionality works](#confirm-existing-functionality)
4. [Performance and user acceptance testing](#Performance-and-user-acceptance-testing)
5. [Test new features](#test-new-features)
6. [Communicate about the upgrade](#communicate)

## Prepare a test environment

To start, create a test environment that mirrors your production environment as closely as possible. The closer your test environment is to the actual environment you will be upgrading, the more accurate a representation you will have of how the upgrade will impact you. This includes identical or similar hardware and operating systems, as well as the same authentication options and network access.

When you've got a test computer or virtual machine ready, follow these steps for creating a test environment.

1. On the existing production environment, create a backup of Tableau Server using the `[tsm maintenance backup](https://help.tableau.com/current/server-linux/en-gb/cli_maintenance_tsm.htm#tsm)` command.
    
    For more information, see [Create a pre-upgrade backup](https://help.tableau.com/current/server-linux/en-gb/db_backup.htm#Creating2).
2. On your test environment, install a copy of the same version of Tableau Server as you have in your production environment.
    
    **Note:** You can download the setup program for your current version from the [Alternate Downloads Site](http://www.tableau.com/en-gb/support/esdalt).
3. Restore your existing database data using the `[tsm maintenance restore](https://help.tableau.com/current/server-linux/en-gb/cli_maintenance_tsm.htm#tsm3)` command.
    
    For more information, see [Restore from a Backup](https://help.tableau.com/current/server-linux/en-gb/db_restore.htm).
4. Manually replicate your existing Tableau Server configuration.
    
    You need to manually configure certain aspects of your environment because when you restore the Tableau database, it doesn't include configuration details and customisations.

## Upgrade the test environment

Follow the appropriate steps for upgrading the test environment:

- [Upgrading Tableau Server (Linux)](https://help.tableau.com/current/server-linux/en-gb/sug_plan.htm)

## Confirm that everything works as expected

After you have the new version of Tableau Server installed and configured in your test environment, you are ready to test. You should test basic functionality, along with any special aspects of server that your organisation relies on. For example, if there are key subscriptions that your organisation relies on, make sure that you test those.

These are some areas of testing to consider:

- **Server processes**. Sign in to Tableau Server as a server administrator, and then open the Server Status page to confirm that all services and processes are running as expected (including on all additional nodes if this is a distributed installation).
- **User access**. Confirm that Tableau Server users can sign in. Test your normal user sign in process. Have some of your users participate in the testing to make sure they are able to sign in as expected, and that they can reach the same content that they have access to in your production environment.
- **Publishing workbooks and data sources**. Have users publish workbooks and data sources from Tableau Desktop to make sure this goes as you expect.
- **Viewing published workbooks**.Have users who are familiar with the content try to view published workbooks make sure they are appearing as expected. Test views embedded in web pages (for example, in SharePoint pages).
- **Subscriptions and extract refreshes**. Manually run some extract refreshes to confirm that they complete successfully. Run some key scheduled extract refreshes to confirm that they complete as expected.
- **Permissions**. Confirm that permissions are still set as expected for users and content.
- **Command-line utilities and APIs**. If applicable, test the command line utilities (tsm and tabcmd) and programmatic access via APIs.

## Performance and user acceptance testing

Use tools like Tabjolt, Replayer, and Scout to do performance and user acceptance testing on your test environment. For more information about these and other performance testing tools, see [Performance Monitoring Tools](https://help.tableau.com/current/server-linux/en-gb/perf_resources.htm).

## Test new features

Take a look at the new features that come with the version you are upgrading to, and at any features that were added between the version you currently have and the new version. Think about how to help your users understand the benefits of the features that apply to your environment.

For more information on new features, see [Tableau Server Release Notes](https://help.tableau.com/current/server-linux/en-gb/whatsnew_server.htm).

## Communicate about the upgrade

The best way to make an upgrade go smoothly is by letting your organisation know ahead of time about the upgrade and how it might impact them. If you've had users help test, take advantage of their experience by having them help communicate the changes they saw while testing. You can also provide user access to the test environment if there are key people who should see the upgraded version before the actual upgrade.