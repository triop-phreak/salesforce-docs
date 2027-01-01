---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b490f5005145ecd5550ce48144cb0da23ae058f9246d2d812f2dd346ed32bbfe
title: New Features for Tableau Next Workspaces
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tua_workspaces.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_workspaces.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c99cb885de4372aedb7f3be02bb810c0429fa31e5cbae07ebf91092fa3b48ee6
description: A Tableau Next workspace organizes your data analysis and facilitates creating new analytical assets, cloning, and referencing assets from Data Cloud or other workspaces. Within workspaces, you have tools for data analysis, including data connections, a semantic model builder and metric creator, and visualization and dashboard builders to share findings with others. Live data connections ensure that your analyses stay up to date.
products:
  - Cross Cloud
release: "264"
---
# New Features for Tableau Next Workspaces

A Tableau Next workspace organizes your data analysis and facilitates creating new analytical assets, cloning, and referencing assets from Data Cloud or other workspaces. Within workspaces, you have tools for data analysis, including data connections, a semantic model builder and metric creator, and visualization and dashboard builders to share findings with others. Live data connections ensure that your analyses stay up to date.

- **[Identify App-Originated Assets in Tableau Next](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_app_badge.htm&release=264.0.0&type=5)**  
    Quickly distinguish which assets in your workspace originated from an app. This visual badge marks every out-of-the-box app, so analysts can distinguish between what assets users with Limited Viewer licenses can see.This badge removes guesswork and speeds up collaborative customization planning. When you hover over the badge, you can see the originating app, version, installation date, and whether the asset is deployed or used on a Salesforce page. Cloned assets don't retain the badge.
- **[Track Where Your Tableau Next Dashboards Are Embedded](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_embed_details.htm&release=264.0.0&type=5)**  
    From the detail panel of any dashboard, see the Lightning pages it's embedded in, with a direct link to each location. Users without access to a page see a count of restricted pages instead of a link. Analysts with a Creator license can use this view to spot actively used dashboards and navigate straight to the page where an asset lives.
- **[Clone Assets and Their Lineage for Safe, Isolated Editing in Tableau Next](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_deep_clone.htm&release=264.0.0&type=5)**  
    Deep cloning copies a dashboard or visualization together with chosen parts of its lineage, re-pointing all references to the new copies so nothing breaks. Before committing, a preview shows exactly how many assets will be created. The operation is atomic: if any part fails, the entire clone rolls back with no partial copies left behind.
- **[Explore Data with Agents in Personal Orgs (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_agents_exploratory_org_ga.htm&release=264.0.0&type=5)**  
    Sync Concierge and the SDM Agent to a Personal org so that analysts can experiment with agent-assisted analytics without affecting production. Agent metadata syncs when you create the Personal org or turn on AI features. If an agent changes after the initial sync, turn AI features off and on to bring the latest agent metadata into the Personal org.
- **[Manage Pre-Production Analytics Assets in Exploratory Orgs](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_exploratory_org_rename.htm&release=264.0.0&type=5)**  
    Personal Orgs are now known as Exploratory Orgs. Keep building, analyzing, and promoting your analytics assets as before. This terminology update applies across your workspaces and administrative settings without affecting existing features, assets, or permissions.
- **[Develop Analytics in a Personal Org and Promote Your Changes (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_exploratory_org_ga.htm&release=264.0.0&type=5)**  
    Personal orgs provide a safe space to combine Tableau Next production data with your own datasets. You can experiment with models and visualizations, and refine your analysis without affecting trusted production content. Share workspace assets with other analysts for feedback, then promote completed work to your production org for broader use.
- **[Replace Source Files to Keep Google Drive Data Lake Objects Current (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_replace_gdrive_dlo.htm&release=264.0.0&type=5)**  
    You can now replace a source file in an existing Google Drive data lake object (DLO) when the file is outdated. Select a file from the original or a different Google Drive connection without recreating the DLO or its refresh schedule. You can also switch file types, such as from CSV to XLSX, when the replacement file or sheet matches the DLO schema.
- **[Stay Oriented in Tableau Next with Tabs Grouped by Workspace](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_workspace_tabs.htm&release=264.0.0&type=5)**  
    Tabs for your open assets are grouped under the workspace they belong to, so you always know which workspace your actions apply to. Open assets from several workspaces side by side, with each workspace in its own tab group.
- **[Compare Two Versions of an Asset to Keep Your Customizations After an App Upgrade](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_compare_asset_versions.htm&release=264.0.0&type=5)**  
    See what changed between two versions of an asset, such as between an asset copy and the original, or after an app upgrade installs a new version. The Tableau Agent gives you an overview of the differences, so you can decide which changes to bring over manually and which customizations to keep.
- **[Find and Open Your Workspaces and Assets from Workspaces Home](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_workspaces_home.htm&release=264.0.0&type=5)**  
    See every workspace you can access in one place. From Workspaces Home, browse or search for workspaces and assets, preview a workspace without opening it, or create a workspace.