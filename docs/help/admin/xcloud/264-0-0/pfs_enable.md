---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ae700b443d51d7d8e92d8acbb040edba57aa28d342e46a25bd5677876a35b52
title: Install and Enable Proactive Asset Service Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pfs_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pfs_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62d9ee98e7c7aba71757648678bc13cadb78033f54350902944f31940416d114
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
    1. Give your instance a unique, easily recognizable name.
    2. Leave the log level as is, unless you require more information about the Proactive Asset Service installation.
    3. Select **Scheduled** and choose which hours and days to refresh Proactive Asset Service.
        
        To ensure that Proactive Asset Service has up-to-date data, add a refresh schedule.
4. Click **Next**.
    
    The install of Proactive Asset Service can take a few minutes. To check the status, go to the App Install History page in Setup.
    
    From the Setup menu, installed versions of Proactive Asset Service display as separate tabs. To view details about the app installation, select an app tab. The app details include the installation status, a list of installation events, and the tasks for each event. You can schedule app refreshes or refresh manually and see details of all the installed app resources like dashboards and data transforms.
    
    The Proactive Asset Service apps are listed as a tab in the Setup page after successful installation. App resources include the Asset Health Score dashboard and its components.
    
    ![resources\_tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-connected_assets-264-0-0-production-enus/cce7f858-3c95-414b-b30a-1a2b1cce011f/connected_assets/images/pfs_setup_app_mgmt_resources.png)