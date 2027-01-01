---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 785575ce0ae5d1414d240a4d35cf28c8b7b52397bc02bddbfb19c7e9f7cae74b
title: Configuring a Calendar for Manual Tasks in Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_configuring_a_calendar_for_manual_tasks_in_order_management_238694.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_a_calendar_for_manual_tasks_in_order_management_238694.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8766e43219a18d6312a7b93d6a06b409ef265559c43408e28f4ef626418d00c0
description: You can set up a calendar with standard operating hours for each work day or special holiday. When you create a manual task, you can then specify the number of work days the task is expected to take.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configuring a Calendar for Manual Tasks in Order Management

You can set up a calendar with standard operating hours for each work day or special holiday. When you create a manual task, you can then specify the number of work days the task is expected to take.

Order Management lets you define standard operating hours, such as working hours for each work day, as well as working hours for exceptions, such as holidays. When you configure a manual task, you can specify the expected amount of time that the manual task is expected to take in minutes, hours, or days. If you choose days, you can specify whether they're working days or calendar days. For example, you can specify 10 days as calendar days, which consist of one week and three days, or working days, which consist of two weeks.

To configure the calendar follow these steps:

1. Click the App Launcher:
    
    ![Lightning App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
2. Start typing operating hours, then click **Operating Hours** in the results.
    
    ![An image of searching for operating hours.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_app_op_hours.png)
3. In the **Operating Hours** page, click **New**.
4. Give the operating hours a name, and if there's not already a default Operating Hours, then check the **Is Default** box.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    You must set one, and only one, Operating Hours as the default.
    
    ![An image of the New Operating Hours page, with the Operating Hours Name field highlighted and the Is Default option checked.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_op_hours_name.png)
5. In the Operating Hours window, click **Operating Hours and Exceptions**, and then click **New**.
    
    ![The Operating Hours screen with the the Operating Hours and Exceptions section highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_op_hours_exceptions.png)
6. Select either **Exception** or **Standard**, and then click **Next**.
    
    - **Exception**: Rare deviations from standard hours, such as holidays.
    - **Standard**: Normal hours, including weekday and weekend hours.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    After setting up an instance of the Exception or Standard hours, you can follow steps 5 and 6 to set up more.
    
    ![The New Operating Hours and Exceptions window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_op_hours_exception_stdn.png)
7. Enter the information in the window, and then click **Save**. The exception or standard hours are saved as part of the Operating Hours that you created.

The new Operating Hours are created and available for use.