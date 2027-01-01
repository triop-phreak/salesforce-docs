---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8780fcad1bafd0b46a13dfcc6bcd41fd682d6175596fdfb7091eb19686d7f450
title: Troubleshoot Your Intelligent Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/view_intell_apps_logs.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.view_intell_apps_logs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0aafea234311e2f31abc512cda71d8ff1bc976ce4f5ab0df22e1b8a3851913ad
description: You can see the logs and state of an Intelligent App, cancel running installations, and troubleshoot problems.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Troubleshoot Your Intelligent Apps

You can see the logs and state of an Intelligent App, cancel running installations, and troubleshoot problems.

To access the logs for your Intelligent App, click the app name and go to the Monitoring tab. The app logs provide details for each installation and task associated with the app. Use this information to troubleshoot why an installation or task wasn’t successful or when an installation was canceled. You can also cancel a running task from the Monitoring tab.

1. From Setup, select your app instance and click **Monitoring**.
    
    ![The Settings tab on the app setup page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/intell_app_hub_logs.png)
2. Search for a particular event by entering the event value in the Search box.
3. View the status of the event, and the progress of individual tasks from the Event field.
4. To manage the event, select an action from the menu accessible from the dropdown list icon ![Down arrow to open the Apps action menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_auto_install_dropdown_icon.png).
    
    For example, you can delete the request.
5. To see all the tasks associated with the event, click the event name. This action displays all the tasks and their status.
6. Review the tasks.
    
    You can see details for each task, such as whether the task was skipped, successful, or failed. You can also see the task type; such as `RecipeExecute`, the phase; such as `validate` or `execute`, and error messages associated with the task to help you troubleshoot.
    
    If log entries are available, you can click the task to see the entries. The log entries provide granular detail for each installation and each task. The logs are helpful for troubleshooting why an installation or task wasn’t successful or when an installation was canceled.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)
    
    Important Log detail level is dependent on the log level selected at app creation. If there are logged events that are equal to or more severe than the selected log level, logs are available for viewing.

For more information on how to use this page for troubleshooting, see the [Use the App Install History Page](https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-app-install-history.html) in the Analytics Templates Developer Guide.