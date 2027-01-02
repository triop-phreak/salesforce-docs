---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e0af844e2a6b46f25f957b23ad80be57713c07266a8a5b14bed85c44e2ed17f
title: Enable Custom Schedules for Subscriptions
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/schedule_enable_custom.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/schedule_enable_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aa6cfbf9c25ebe6e168db68d93424e770d74d3619661f4ad116503bd355166c1
description: Enable custom subscription schedules per site on Tableau Server.
---
[Skip to main content](#main-content)

# Enable Custom Schedules for Subscriptions

Custom schedules for subscriptions allow users to receive email messages on a schedule that they define, rather than using a fixed schedule defined by a server administrator. Custom schedules for subscriptions have been available to users of Tableau Cloud since March 2017, and these schedules can now be enabled on a per-site basis in Tableau Server version 2018.2. Enabling custom schedules for subscriptions is a permanent change on any sites where you make this change. Any sites where you don’t enable custom schedules remain on fixed schedules defined by a server administrator.

## Enable custom schedules

Before you can enable custom schedules on one or more sites, you must first enable custom schedules on Tableau Server, and then enable custom schedules on one or more sites on that server. To learn more about enabling subscriptions on Tableau Server, see [Set Up a Site for Subscriptions](https://help.tableau.com/v0.0/server/en-us/subscribe.htm).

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
    3. On the **General** tab, under **Subscriptions**, select the following checkbox: **Permanently convert from fixed schedules created by administrators to custom schedules created by users. (You can't undo this)**.
    4. Click **Save**.

When custom schedules are enabled on a site, all fixed schedules with a subscription are converted to an equivalent custom schedule.