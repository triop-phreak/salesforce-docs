---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be46261b3c5f3ecc0d65304bacb7e9f20cfe02ed286f7367b0eed3eb642ef430
title: Configure and Run a Log Center Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configure_and_run_log_center_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configure_and_run_log_center_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b62ea5578e8c685a004a66d60a5fd959890a5b1f24ea15be2081acf8b8541246
description: Search for messages from system and custom code in B2C Commerce Log Center.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure and Run a Log Center Search

Search for messages from system and custom code in B2C Commerce Log Center.

1. Start Log Center.
2. From the Search Tab, select **New Search**.
3. On the left-hand side of the page, set filters to narrow your search.
4. Conduct a search in one of the following ways.
    
    - To conduct a basic search, enter one or more search terms in the search text field and click the search icon.
    - To conduct an advanced search, click the **LCQL** checkbox next to the search text field. Select one or more query fields and enter query text in parentheses. Press the space bar after a closing parenthesis to select the AND or OR operator. To execute the search, click the search icon.
    
    For more information about the LCQL (Log Center Query Language) syntax used in advanced searches, click the question mark (?) near the search icon.
5. To save the search, click the down arrow next to the search icon and select **Save search**. To retrieve it later, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Search** | **Manage Saved Searches** from the main menu.
    
    You can share the URL of a saved search with other users.
6. To configure ongoing notifications for the search, follow these steps.
    1. Click **Enable notification**.
    2. Enter the name of the search.
    3. Select the time interval.
        
        To save the search notification settings without sending any notifications, click **Disable**.
    4. To send a notification every time the search returns any results, select **Always Send Notification**. To only send notifications when the search returns at least some results, set the **Threshold** to that number.
    5. To send a test notification, click the test icon.