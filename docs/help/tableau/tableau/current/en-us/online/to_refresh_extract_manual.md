---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ccca8f1f49476b4dcd5a0d7e429c7777e2ab201490c80981aba44ef6210f29e
title: Start a Refresh Task Manually
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/to_refresh_extract_manual.md
canonical_url: https://help.tableau.com/current/online/en-us/to_refresh_extract_manual.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 25ea1b7a64dd748a720680df1d5d192407227f5e8b85f6d112bbcf6ff7a1c4fb
description: Manually start an extract refresh task on Tableau Cloud or Bridge.
---
[Skip to main content](#main-content)

# Start a Refresh Task Manually

You can refresh extracts of data hosted with most cloud data providers directly on Tableau Cloud. You can run a refresh from Tableau Bridge for data sources you’ve set up there.

If a data source has scheduled refreshes, running a manual refresh does not affect the schedule.

## Run a refresh on Tableau Cloud

1. Sign in to the Tableau Cloud site to which the data source is published.
2. On the Data Sources page, select the More actions icon (…) next to the data source you want to refresh, and then select Refresh Extracts Now from the menu.
    
    ![](/tableau/current/en-us/online/en-us/Img/data_source_refresh_manual_221x707.png)
3. Under Refresh Extracts Now, click Incremental Refresh or Full Refresh.
    
    ![](/tableau/current/en-us/online/en-us/Img/data_source_refresh_now_617x132.png)

Incremental Refresh

This option fetches and appends only the new data to the extract, which reduces download time.

Full Refresh

This option rebuilds the entire data extract from scratch, which can take longer and be expensive on the database.

**Note:** For data sources that have scheduled refreshes, site administrators can initiate a refresh also from the Actions menu on the Tasks > Extract Refreshes page.

## Run a refresh in the Tableau Bridge client

Open Tableau Bridge from the Windows system tray, and select the Run now icon (![](/tableau/current/en-us/online/en-us/Img/to_sync_runnow_icon.png)) for the data source.