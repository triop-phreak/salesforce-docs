---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ecbb6af287214795df150e3fbfe987ff0d6b2d1f1dd499121b09579d905f3cad
title: Enable Custom Schedules for Subscriptions
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/schedule_enable_custom.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/schedule_enable_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bdc3b51dc24fb5cb83da4d6be17229e781a0fd83a275def32f0bf17fc7d3b273
description: Enable custom subscription schedules per site on Tableau Server.
---
[Skip to main content](#main-content)

# Enable Custom Schedules for Subscriptions

Custom schedules for subscriptions allow users to receive email messages on a schedule that they define, rather than using a fixed schedule defined by a server administrator. Custom schedules for subscriptions have been available to users of Tableau Cloud since March 2017, and these schedules can now be enabled on a per-site basis in Tableau Server version 2018.2. Enabling custom schedules for subscriptions is a permanent change on any sites where you make this change. Any sites where you don’t enable custom schedules remain on fixed schedules defined by a server administrator.

## Enable custom schedules

Before you can enable custom schedules on one or more sites, you must first enable custom schedules on Tableau Server, and then enable custom schedules on one or more sites on that server. To learn more about enabling subscriptions on Tableau Server, see [Set Up a Site for Subscriptions](https://help.tableau.com/current/server-linux/en-gb/subscribe.htm).

**Step 1: Enable custom schedules on Tableau Server**

From a command prompt with Tableau administrator permissions, run the following commands:

```
tsm configuration set -k features.SelfServiceSchedules -v true
tsm pending-changes apply
```

This operation will restart Tableau Server.

**Step 2: Enable custom schedules on a site**

1. Log in to Tableau Server as a server administrator using a web browser:
    
    ```
    https://<hostname>/#/login
    ```
2. Browse to the **Site Settings** page for a site, and then enable custom schedules:
    
    1. Click **All Sites**, and then choose one of the sites from the drop-down list.
    2. Click **Settings**.
    3. On the **General** tab, under **Subscriptions**, select the following tick box: **Permanently convert from fixed schedules created by administrators to custom schedules created by users. (You can't undo this)**.
    4. Click **Save**.

When custom schedules are enabled on a site, all fixed schedules with a subscription are converted to an equivalent custom schedule.