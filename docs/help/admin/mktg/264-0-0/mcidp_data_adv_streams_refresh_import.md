---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 503e3a34d95238dc1d7865b084d59e5834fe9172e06054e59ffd26455eefb723
title: MDP Import Data via Technical Vendor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_adv_streams_refresh_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_refresh_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a8d2adafc75299c65dd3e0a2472dd4bbe21b80c6d9d309a34826090093c7b9c
description: Importing data via technical vendors schedules the data stream to update automatically via a remote server. This method tells the platform to import files from remote servers according to the delivery method of your choice. The settings are dynamic and based on the technical vendor you select. Typically, you use this method when you want to retrieve data from an external source and have it update automatically. Available for TotalConnect data streams.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Import Data via Technical Vendor

Importing data via technical vendors schedules the data stream to update automatically via a remote server. This method tells the platform to import files from remote servers according to the delivery method of your choice. The settings are dynamic and based on the technical vendor you select. Typically, you use this method when you want to retrieve data from an external source and have it update automatically. Available for TotalConnect data streams.

For example, if you have monthly reports in a Dropbox folder, you can use this type of connection to pull the reports from the source monthly.

1. Navigate to the **Import** tab.
2. Expand **Data Streams List**.
3. Select the data stream that you want to modify.
4. At the top right-hand corner of the page, click **Automate Data Refresh**.
    
    ![Automate Data Refresh](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_streams_refresh_auto.png)
5. To configure the automatic pull from a technical vendor, click **Import Data** (1) and then click **Select Technical Vendor** (2). The settings can vary per technical vendor, but some of them overlap. This example shows the settings when configuring a connection to Dropbox.
    
    ![Configuring refresh with Dropbox](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_streams_refresh_dropbox.png)
    
    - **Schedule Frequency** — Select the frequency with which the data stream pulls files from the external source. You can choose once, hourly, daily, weekly, bi-weekly, monthly, quarterly, and yearly.
    - **Credentials** — Select your credentials to authenticate with the platform where your files are stored. If a set of credentials hasn’t been added to MDP previously, to create a new authentication, click **Add New**.
    - **Directory** — Enter the directory where your files are located. To evaluate any MDP functions that were used as part of the directory or file name, use the **Evaluate** button.
    - **File Name Wildcard** — Set a wildcard to instruct the data stream which file to pick from the directory or folder. For example, use the asterisk for a part of a file name that could vary. For example, \*.report.xls covers both May.report.xls and June.report.xls. To evaluate any MDP functions that were used as part of the file name, click **Evaluate** next to the text box.
        - If you want to pull a specific file, for example, an Excel file, you can use the File name wildcard option and enter \*.xlsx. If you want to include certain parts of the names of the files you want to retrieve when uploading the data, you can also use the File name wildcard match option. For example, let’s say you have 100 files in your directory and you want to retrieve only those files that contain the word “Campaign”. Because only 20 files contain the word, we expect only 20 files to be retrieved.
        - In this case, you can use the wildcard option using this syntax: \*Campaign\*. Because this is a file name, not a file extension, you must use the correct syntax.
            - Add two asterisks around the word that you want used in the filtering. You can also retrieve files from cloud storage daily in a directory named with today’s date by adding to the directory path `FORMATDATE(TODAY(), 'yyyy-MM-dd')`.
            - Functions like `TODAY()` and `NOW()` always return the date in UTC timezone (not the timezone of the workspace) when they’re used in this feature.
    - **Delete after download** — Enable this checkbox to delete the files from your vendor or file storage after they’re downloaded by the platform.
    - **Retrieve only new files** — Enable this checkbox to only retrieve files that were modified after the most recent retrieval.
    - **Merge files** — Enable this checkbox to merge multiple files into a single file before processing. All files must have identical headers.