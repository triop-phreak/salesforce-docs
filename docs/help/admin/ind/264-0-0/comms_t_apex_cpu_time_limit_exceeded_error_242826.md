---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 900cd142d3f105d0b9d6176413772a43e473bfe147c86bdea83a39ad99180dc8
title: Apex CPU Time Limit Exceeded Error in Industries Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_apex_cpu_time_limit_exceeded_error_242826.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_apex_cpu_time_limit_exceeded_error_242826.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8c8fe6974b304d57814d09193f6327122b5d320fbcc7a786867798f401e7ccf
description: When submitting an order, if you get an error saying Apex CPU time limit exceeded, the most likely cause is that the LoggingEnabled custom setting is set to true. To resolve the problem, set LoggingEnabled to false.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Apex CPU Time Limit Exceeded Error in Industries Order Management

When submitting an order, if you get an error saying `Apex CPU time limit exceeded`, the most likely cause is that the LoggingEnabled custom setting is set to true. To resolve the problem, set LoggingEnabled to false.

The LoggingEnabled setting uses more processing power than is necessary for day-to-day operations. Support occasionally requests that customers turn it on for debugging, but otherwise, it's best to leave it off.

To set the LoggingEnabled custom setting to false, follow these steps:

1. In the Quick Find box of Lightning environment Setup, enter Custom Settings, then click **Custom Settings**.
    
    ![An image of the Setup button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-setup_btn_setup_sel.png)
2. Find **General Settings** and click the **Manage** link next to it.
    
    ![The Custom Settings screen, with Manage highlighted next to General Settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_cust_set_general.png)
    
    If General Settings isn't available, add a new entry under Custom Settings.
    
    1. In the Custom Settings, click **New**.
    2. In the Custom Settings Definition, add General Settings in the **Label** field and GeneralSettings in the **Object Name** field.
    3. Click **Save**.
3. Click the **Edit** link next to **LoggingEnabled**.
    
    If LoggingEnabled setting isn't available, add a new entry under General Settings.
    
    1. In the General Settings, click **New**.
    2. In the Data Type, select **Text**.
    3. In the New Custom Field, add LoggingEnabled in the **Field Label** field and 8 in **Length** field.
    4. Click **Next**.
    5. Click **Save**.
4. Replace the text in the **Value** field with the word false and click **Save**.
    
    Logging is now disabled, and OM requires less processing, which reduces the likelihood of receiving the Apex CPU time limit exceeded error when you submit an order.