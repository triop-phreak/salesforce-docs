---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e2f8411661b49656d71ff2f3ac01a0b0877b78cc7c351d406ab99fc9e280c07
title: Identify Locales in Use by User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_locales_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_locales_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba792de713b47b1a8287cbc67b4bcb25ad89e174ccbcb6c25c1d99710c0e8b9b
description: To gather information about the users for each locale, use a custom field to create a report that lists users by locale code.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Identify Locales in Use by User

To gather information about the users for each locale, use a custom field to create a report that lists users by locale code.

To identify which users chose to use each locale, create a [custom field](https://help.salesforce.com/s/articleView?id=xcloud.admin_locales_custom_object.htm&release=264.0.0&type=5 "To identify which users chose to use each locale, create a custom field on the User object. Then use that custom field to create a report that lists users by locale code.") on the User object.

1. Click the App Launcher (![Icon with nine grey boxes on a white background.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/app_launcher_icon.png)).
2. In the search box, enter Reports, and select **Reports**.
3. Click **New Report**.
4. In the Report Type search box, enter Users, and click **Users**.
5. Click **Continue**.
    
    The report opens in edit mode and shows a preview. The default report contains commonly used fields for the User object.
6. Group the users by locale code first. In the Outline pane, under Groups, enter Locale Code into the search box, and select **Locale Code**.
7. Then group the users by the locale name. In the Outline pane, under Groups, enter locale into the search box, and select **Locale**.
8. To see what the report looks like, click **Refresh** above the report preview.
    
    The preview shows the report grouped by locale code with the locale name beside it.
    
    ![Report builder screen with report preivew and outlne tab showing grouping by Locale Code and Locale.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/admin_locales_users_by_locale_report_build.png)
9. Click **Save & Run**.
10. Enter a name for the report such as Users by Locale Code, select a folder to save the report, and then save your changes.
    
    Your report groups data by locale code and shows the full locale name for each code. This view can help you compare the locales in use in your org against the changes when you enable the ICU locale formats.
    
    ![Report results that show users grouped by locale code and locale ID.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/admin_locales_users_by_locale_result.png)

To view the users who chose one of the affected locales, filter the report by locale code.