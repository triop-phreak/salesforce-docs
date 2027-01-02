---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b05842f60a0a9cb08a73353ac55fde1d1f218cd45dd1f7c9564a379afcdc5610
title: "Migration Plans: Source Projects"
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/online/cmt-plan_source_projects.md
canonical_url: https://help.tableau.com/v0.0/online/en-gb/cmt-plan_source_projects.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b6dd4736e7f26bf79c2378d50ab662eafe5487e37484cc8790213948ad0214d4
description: Select source projects that determine which content is available to migrate in a plan.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Migration Plans: Source Projects

The next step in creating a migration plan in the Tableau Content Migration Tool is to select the source projects. Source projects are the projects the workbooks and published data sources will be migrated from. The projects you choose determine which workbooks are available to migrate in the next step of the migration plan.

## Step 1: Select your source project

There are two options when selecting source projects, All Projects, and Specific Projects:

![Interface for selecting all projects for migration with a refresh option.](/tableau/next/en-gb/online/en-gb/Img/cmt-plan-source-proj-select-all.png)

The All Projects option selects all projects from the source site you specified in the Servers step. The Specific Projects option allows you to select specific projects from the source site.

**Note:** Source projects must contain workbooks or data sources. Content Migration Tool will not migrate empty projects.

![Project selection interface with options to select specific projects for migration.](/tableau/next/en-gb/online/en-gb/Img/cmt-plan-source-proj-select-specific.png)

You can select each project individually or use the Select All button and then clear selections for the projects you don't want to include. If you make any changes on the source site while on this step, you can use the Refresh button to update the projects list.

![A button labelled "Refresh".](/tableau/next/en-gb/online/en-gb/Img/cmt-plan-source-proj-refresh.png)

## Step 2: Select project options

Once the source projects are selected, select which project options to apply for the destination location. There are options to create projects that don't exist, in addition to copying project permissions and ownership from the source location. To assign new content ownership based on user mappings, select Apply User Mappings.

![Options menu for project creation and user mapping application in a migration project.](/tableau/next/en-gb/online/en-gb/Img/cmt-plan-source-proj-options.png)

- Create Destination Projects: Automatically create projects that don't exist in the destination location. Content Migration Tool will not create destination projects if the source project is empty or no workbooks or data sources are selected. By default, attempts to migrate to a non-existent project will result in a failed migration.
- Copy Project Permissions: Copy source project permissions as closely as possible.
- Copy Project Owner: Copy project ownership settings from the source location to assign the project owner.
- Apply User Mappings: Apply user mappings to assign content ownership of projects in the destination location. Content ownership won't be applied if the destination project already exists. For more information, see [Migration Plans: Permissions and Ownership](https://help.tableau.com/v0.0/online/en-gb/cmt-plan_users.htm).

## Step 3: Continue to the next step

After selecting the source projects, click Next to continue to the [Migration Plans: Workbooks](https://help.tableau.com/v0.0/online/en-gb/cmt-plan_workbooks.htm) section of the planning phase. If you are migrating workbooks between two projects on the same Tableau site, you'll choose your destination project in the next section.

## Who can do this

Tableau site user with an Explorer role or higher. To migrate content, you must have **View** and **Download/Save a Copy** capabilities for workbooks on the source site and **View** and **Publish** capabilities for target projects on the destination site. For more information, see [Permissions](https://help.tableau.com/v0.0/online/en-gb/permissions.htm).