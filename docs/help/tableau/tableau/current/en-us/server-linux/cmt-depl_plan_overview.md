---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c9255cd14cd736dd02a5b72b614ba53cd4e412191da8d4b69341fb7a0baad24e
title: Migration Plan Overview
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/cmt-depl_plan_overview.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/cmt-depl_plan_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a77dbf575d28929d63047497b286d220c3dc2758b6c6674e5fbd09b88211b5cd
description: Understand the Content Migration Tool migration plan process for moving content between projects.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Migration Plan Overview

Tableau Content Migration Tool creates a streamlined process for migrating Tableau content between sites and projects. The easy-to-follow plan can be audited, is repeatable, and works via a batch process so any number of workbooks and data sources can be migrated in a simple and efficient process.

The Content Migration Tool will display contextual tips to walk you through creating or editing a migration plan. Once you select the source and destination sites, a summary of your migration will be displayed at the top of the screen as follows:

![Migrating from one website to another.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-summary.png)

## Limitations when migrating content

Before you start, make sure you understand the limitations when migrating content using the Content Migration Tool. For more information, see [Migration Limitations](https://help.tableau.com/current/server-linux/en-us/cmt-migration_limitations.htm).

## Encryption keys

Each migration plan file is generated with an encryption key unique to the application that created the plan. Encryption keys can be shared if the migration plan needs to be run through an application that did not originally generate the file. When sharing encryption keys, you will need to overwrite the existing key in the application to run the migration plan. To view your encryption key, select Help > Settings.

![Settings menu with options for legacy license key, diagnostics, and security encryption key.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-encryption.png)

If you will be using the Content Migration Tool Console Runner for migration plans, you must specify the encryption key using the `tabcmt-runner encryption` command before running the plan. For more information, see [Using the Tableau Content Migration Tool Console Runner](https://help.tableau.com/current/server-linux/en-us/cmt-deployment_console_runner.htm).

## Migration process

### Step 1: Start

The core of the migration process is creating a plan, which you can save and re-use for future migrations or modify and update as needed. The first step is choosing whether to create a new plan, or select a previously saved plan.

To create a new plan, click Create New Plan. If you already created a migration plan and want to use it, click Browse for a Plan.

![Buttons labeled "Create New Plan" and "Browse for a Plan."](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-start.jpg)

By default, all of your saved migration plans will be stored in the `Tableau Content Migration Tool Plans` folder in your My Documents folder. All migration plans are saved with a `.tcmx` extension, with recently accessed plans listed separately to make them easy to select:

![Path to Create New Plan, Browse for a Plan, and view Recent Plans.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-recent.png)

You can select a recently accessed plan and duplicate it to modify the plan and save it as a new plan. Select the plan you want to copy and click Duplicate.

![A Duplicate icon.](/tableau/current/en-us/server-linux/en-us/Img/cmt-icon-duplicate.png)

### Step 2: Planning

The Content Migration Tool guides you through building or editing your migration plan in six steps.

Click on each step for detailed instructions:

- [Migration Plans: Sites](https://help.tableau.com/current/server-linux/en-us/cmt-plan_servers.htm)
- [Migration Plans: Source Projects](https://help.tableau.com/current/server-linux/en-us/cmt-plan_source_projects.htm)
- [Migration Plans: Workbooks](https://help.tableau.com/current/server-linux/en-us/cmt-plan_workbooks.htm)
- [Migration Plans: Published Data Sources](https://help.tableau.com/current/server-linux/en-us/cmt-plan_datasources.htm)
- [Migration Plans: Permissions and Ownership](https://help.tableau.com/current/server-linux/en-us/cmt-plan_users.htm)
- [Migration Plans: Migration Scripts](https://help.tableau.com/current/server-linux/en-us/cmt-plan_scripts.htm)
- [Migration Plans: Plan Options](https://help.tableau.com/current/server-linux/en-us/cmt-plan_options.htm)

### Step 3: Migration

Once you have completed your plan, you are now ready to run the batch process for migration. When you reach the final step of the migration, a plan summary displays for your verification:

![Review plan summary with a list of data sources detailing the review's source, destination, projects, workbooks, published data sources, and auto-archive.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-summary-verification.png)

If you want to change any aspects of your plan, you can click on a section in the left sidebar to go directly to that phase. When you are ready, click Run to begin your migration.

When you click Run, the migration tool will prompt you about any unsaved elements of your plan. By default, any unsaved elements will be saved when you click Yes. Remember you can always keep your previous plan without making any changes by duplicating it during the Start phase of the migration process.

![Option to confirm plan save.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-save-confirm.png)

Your migration plan will run and a status bar displays for the overall plan progress and each workbook being sent to the destination server.

![A progress bar indicating the download of source workbooks and test data for 2019.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-status.png)

When the plan finishes running, you can click the tabs at the bottom of the screen for more information about the migration.

#### Published workbooks

Published Workbooks details the newly published workbooks and the projects where they were migrated.

![A table displaying published workbooks, projects, and a link to view the data on Tableau Server.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-pub-workbooks.png)

#### Published data sources

Published Data Sources details the newly published data sources and the projects where they were migrated.

#### Output

The Output tab details the migration log of your plan.

![Information about a Tableau Content Migration Tool run.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-output.png)

You can save this log by clicking Save Log.

![A Save Log icon.](/tableau/current/en-us/server-linux/en-us/Img/cmt-icon-save-log.png)

#### Errors and warnings

The Errors and Warnings tab highlights any problems that occurred during the migration.

![A table of errors and warnings, complete with messages, workbooks or data sources, and projects.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-errors.png)

You can correct these and rerun your plan. When you have completed your migration and saved your plan, click Done to finish.

![A Done icon.](/tableau/current/en-us/server-linux/en-us/Img/cmt-icon-done.png)

## Who can do this

Tableau site user with an Explorer role or higher. To migrate content, you must have **View** and **Download/Save a Copy** capabilities for workbooks on the source site and **View** and **Publish** capabilities for target projects on the destination site. For more information, see [Permissions](https://help.tableau.com/current/server-linux/en-us/permissions.htm).

## Other articles in this section