---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27eb8d9b988c14f9e6bbe8ac6f2dbebf412c7f53e3e9cacae87f50892dc6a03f
title: Install and Enable Proactive Asset Service Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/fs_pas_next_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.fs_pas_next_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7afdc854bd2097a83cb79a5bcda8c7d21cfe795fbf56863d62894bac5d9cbba8
description: After data is ingested into Data Cloud and CRM Analytics is enabled, you’re ready to install Proactive Asset Service.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Install and Enable Proactive Asset Service Intelligence

After data is ingested into Data Cloud and CRM Analytics is enabled, you’re ready to install Proactive Asset Service.

1. On the Proactive Asset Service Setup page, click **Install** for the Install and Enable Proactive Asset Service step.
    
    Proactive Asset Service checks whether your org includes the data and settings to transform the data model objects and create the dashboards and components. If you receive an error message, follow the instructions and then restart the installation process.
2. When the readiness checks are completed, click **Next**.
3. Complete the Proactive Asset Service installation.
    
    - Select **Scheduled** and choose which hours and days to refresh Proactive Asset Service.
    - To ensure that Proactive Asset Service has up-to-date data, add a refresh schedule.
    - Leave the log level as is, unless you require more information about the Proactive Asset Service installation.
    - Give your instance a unique, easily recognizable name.
4. Click **Next**.
    
    The install of Proactive Asset Service can take a few minutes. To check the status, go to the App Install History page in Setup.
    
    From the Setup menu, installed versions of Proactive Asset Service display as separate tabs. To view details about the app installation, select an app tab. The app details include the installation status, a list of installation events, and the tasks for each event. You can schedule app refreshes or refresh manually and see details of all the installed app resources like dashboards and data transforms.
    
    The Proactive Asset Service apps are listed as a tab in the Setup page after successful installation. App resources include the Asset Health Score dashboard and its components.