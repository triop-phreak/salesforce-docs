---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c9c03acdffd4a117d6ea3c5b4c88d1dce3784cb5e47ea6fc89ff99b8e7db194
title: Reset a User's Password Using the Developer Console (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_reset_a_user_s_password_using_the_developer_console_66904.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_reset_a_user_s_password_using_the_developer_console_66904.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d006bef4c5a1ff8bb9fda7cca933bd52aee4a271323b9b03930bc3ead961e7c
description: If you provide a dummy email ID while adding an agent user, then you won't be able to validate that user using the link sent to the user's email ID. In such cases, you can reset a user's password by using the Developer Console.
products:
  - Communications
release: "264"
---
# Reset a User's Password Using the Developer Console (Managed Package)

If you provide a dummy email ID while adding an agent user, then you won't be able to validate that user using the link sent to the user's email ID. In such cases, you can reset a user's password by using the Developer Console.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

After resetting the user's password, you can log in as that user.

1. On the Users page, filter the list of users to view the active users.
2. Go to the user whose password you want to set. Make a note of the value in the **Username** column.
3. In **Settings**, click **Developer Console**.
4. In **Debug**, click **Open Execute Anonymous Window**.
5. Enter the following Apex code, and replace the placeholder username and password with the username and password that you want to set.
    
    ```
    User usr = [SELECT Id FROM User WHERE username = 'username'];
    System.setPassword(usr.Id,'your_password');
    ```
6. Click **Execute**.