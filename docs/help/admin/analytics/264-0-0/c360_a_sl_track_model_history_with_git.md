---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5ece8f1248ae63e7c3a7471815f09734d58a4dfeddf18d9cad9afb63b010a5c
title: Track Model History with Git
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_track_model_history_with_git.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_track_model_history_with_git.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 614dc019da4986b2ae46a81b7ebf6d149a723a54cd5ec621f58580acb2d03d93
description: If your model folder is inside a Git repository, use version history features to track changes over time.
products:
  - Data 360
release: "264"
---
# Track Model History with Git

If your model folder is inside a Git repository, use version history features to track changes over time.

- View model history to see all commits that modified the model folder.
- Compare historical versions to see a visual diff between two commits.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note

The model folder must be inside a Git repository for history features to work.

## View Model History

View the commit history for a model folder.

Right-click `model.json` or the model folder, and choose **View Model History**. The history view displays:

- All commits that modified the model folder
- Author, date, and commit message for each change
- The option to select any two commits for visual comparison

## Compare Historical Versions

Compare two commits to see how a model changed over time.

In the **Model History** view, select two commits and choose **Compare**.

The extension displays a visual diff showing changes between the selected versions. Use this feature to:

- Track who changed what and when
- Review the evolution of your model
- Roll back to a previous state if needed

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note

The model folder must be inside a Git repository for history features to work.