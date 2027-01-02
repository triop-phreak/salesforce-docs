---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5853c1e255b1e1c7e943c03d4c1cd3f30bcb5a76dd180fbfb66ce8bb11287e90
title: Using a Blue/Green approach for upgrading Tableau Server
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/server-upgrade-blue-green.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/server-upgrade-blue-green.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e0be04526e7f4e29967232cd5dfa03cb0a132a9c2ba11a74e020ff315826a705
description: Use a Blue/Green approach to upgrade Tableau Server with reduced risk.
---
[Skip to main content](#main-content)

# Using a Blue/Green approach for upgrading Tableau Server

While many organisations are well-served by performing an in-place upgrade of Tableau Server, other organisations with mission-critical use of Tableau may want a more robust, enterprise-grade upgrade approach which uses investments of additional effort and resources to reduce risk and impact. In these cases, Tableau recommends a “Blue/Green” upgrade approach to achieve that outcome, characterised by:

- Reliable deployment of applications into a freshly configured host non-production environment (versus an in-place upgrade)
- Performing pre-production testing of the new version in your non-production environment to validate business-critical functionality, including testing common use cases to detect changes in behaviour that may impact the organisation
- Testing in production-identical environments to validate integrations and resource requirements
- The ability to roll back to the previous version rapidly

This high-level guidance describes a Blue/Green approach to upgrades that has been successfully used by many of our biggest customers to upgrade Tableau Server (and other mission-critical applications) with confidence. Blue/Green upgrades are a [long-established industry practice](https://martinfowler.com/bliki/BlueGreenDeployment.html "Martin Fowler's \"BlueGreenDeployment\""); there are many variations and the specific steps below are one possible path. If you’re seeking specific guidance on customising this approach for your organisation’s next upgrade, talk to your Premium Support Technical Account Manager, or discuss a services engagement with your account executive or delivery partner.

The Blue/Green approach involves installing a new version of Tableau Server in a non-production environment (your “Green” installation) that mirrors the configuration of your existing production environment (your “Blue” installation). For purposes of your Tableau licence, note that Tableau grants a standard right to two (2) non-production environments to support the single production environment in your deployment, as further described in the governing licence agreement. These non-production environments should be able to be taken down and used for this method consistent with the intended use of a test environment as described in this Tableau Knowledge Base article: [Licensing a Tableau Server Test Environment](https://kb.tableau.com/articles/howto/test-environment-license?lang=en-gb).

By copying your content from the production environment to the Green installation in your non-production environment (for example, your test environment), you can create an upgraded instance of Tableau Server with minimum downtime and the safety net of having the original production installation to fall back on if necessary. Once you’ve determined that all your critical content in the Green environment is functional, switch your users over to the new environment (Green). Your Green environment becomes your production environment, and your original installation (Blue environment) can be maintained as a non-production environment to support your next upgrade.

What follows is a high-level outline of the steps necessary to use Blue/Green as an approach to upgrade Tableau Server. These assume you have a load balancer or DNS that allows you to redirect user traffic from one installation to the other, and that you have downloaded the new version of Tableau you want to upgrade to.

**Important:** Your Blue/Green installations should be treated as production environments. They should not serve as disaster recovery or general testing environments. For more details on Disaster Recovery, please see [Disaster Recovery](https://help.tableau.com/current/blueprint/en-gb/bp_hardware_platform.htm#disaster-recovery) in the Tableau Blueprint.

1. Create a second installation of servers that mirrors your production installation of Tableau Server as closely as possible. This second environment is your Green installation, a non-production environment. It should have a similar capacity, resources and configuration as your production environment (“Blue”) because your Green instance will become your production instance after the upgrade.
2. Create an initial backup and settings export of your Tableau Server Blue installation. You’ll use these for initial user acceptance testing (UAT) in Green. Later, you’ll create final, up-to-date backup and export to use when actually switching from Blue to Green.
    
    1. Backup: For details on creating backups, see [Back up Tableau Server Data](https://help.tableau.com/current/server-linux/en-gb/db_backup.htm).
    2. Settings export: Along with a backup, you'll also need to export the settings from the Blue installation. Some settings will need to be manually recreated in the Green environment. For more information, see [Backup assets that require a manual process](https://help.tableau.com/current/server-linux/en-gb/backup_restore.htm#Backup2)
3. Install the new version of Tableau Server in Green. You should specify the same Identity Store type and Run As service account as you use in Blue.
4. Use the initial Blue backup and settings export to update the Green installation.
    
    1. Restore the backup from the Blue environment in the Green installation.
    2. Import the settings you exported from the Blue installation. The .json file that you exported cannot always be imported directly. You will probably need to edit or remove the section. Expect to make more manual changes between major version upgrades. For example, topology information might be incomplete and result in a non-functional Tableau Server configuration. See [Restoring core Tableau Server functionality](https://help.tableau.com/current/server-linux/en-gb/backup_restore.htm#Restorin).
5. Disable any scheduled tasks in Green to avoid sending duplicate messages while testing and to avoid overloading database resources. For details, see [Server Upgrade - Disable Scheduled Tasks](https://help.tableau.com/current/server-linux/en-gb/server-upgrade-baseline-disable-tasks.htm).
6. Test the Green installation to confirm that it is functioning as expected. Perform User Acceptance Testing (UAT), and simulate any load testing if desired. If you have scripts or API integration with Tableau, you should test these as well. The more complete your testing, the better prepared you will be to address any discrepancies between your original Blue installation and your new Green installation.
7. Prepare the Blue installation so you can create a backup and export settings you’ll use for production in Green. This might mean restricting access to Tableau or sending a message instructing users not to make any changes to their content and warning them that any changes made after you create your backup will be lost.
8. Create a final backup of Blue. This is the backup you will use to bring Green up to the most recent production content. If you do regular backups, you can use your latest production backup, keeping in mind that any changes or updates done in Blue after the backup is created will be lost. We recommend a “change freeze” on your production environment after this backup is taken, so no new workbooks or data sources are added, and there are no changes to existing content.
9. Export the settings in the Blue environment, paying attention to those assets you may need to handle manually. For more information, see [Restoring core Tableau Server functionality](https://help.tableau.com/current/server-linux/en-gb/backup_restore.htm#Restorin).
10. Restore the final Blue backup and import the Blue settings file to Green. Make any manual configuration changes necessary.
11. Perform UAT/sanity checks on Green content.
12. Re-enable schedules for any jobs, subscriptions and notifications you disabled in Step 5 above.
13. Switch your users to Green using a load balancer or DNS, and block access to Blue.
14. Verify that the Green server is functional as desired and monitor for production load issues. If you have Advanced Management, you can use the Resource Monitoring Tool to monitor performance.
15. (Optional) If you're not keeping your Blue environment for future upgrades, deactivate the Blue environment product keys:
    
    - For Tableau Server 2021.4 and later activated with ATR, see [Deactivate Product Key](https://help.tableau.com/current/server-linux/en-gb/license_deactivate.htm).
    - For any version of Tableau Server not activated with ATR, see [Deactivate Product Key](https://help.tableau.com/current/server-linux/en-gb/license_deactivate.htm).
    - For Tableau Server 2021.3 and earlier activated with ATR, see [Move a Server ATR Licence to Another Tableau Server](https://help.tableau.com/v2021.3/server/en-gb/atr_service.htm#move-a-server-atr-license-to-another-tableau-server).
16. (Optional) If you're not keeping your Blue environment for future upgrades, stop the Blue environment and prepare it for decommissioning. For details about decommissioning, see [Remove Tableau Server from Your Computer](https://help.tableau.com/current/server-linux/en-gb/remove_tableau.htm).