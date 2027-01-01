---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 449bf889a5fba5bb5fe3f414447dc7c460a844d640880f527b15f2849d97691b
title: Configure Settings for the Order Management Purge Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_configure_settings_for_the_order_management_purge_job_240224.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_settings_for_the_order_management_purge_job_240224.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2961eed6af86bb0778f3d39a8fe930a07bafac8ddda0c7c340710535998d912
description: You have to configure the settings for the purge job before scheduling it. To do so, edit the relevant custom settings.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Settings for the Order Management Purge Job

You have to configure the settings for the purge job before scheduling it. To do so, edit the relevant custom settings.

For details about each of the four relevant settings, see: [Order Management Standard: Settings for Automatic Purging of Orchestration Data](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardsettings_for_automatic_purging_of_orchestrationdata_240277.htm&release=264.0.0&type=5 "Administrators in OM Standard can schedule routines in Order Management to automatically purge old orchestration data from the records. This overview discusses the settings that you will configure when scheduling purges.")

1. From Setup, type Custom Settings in the **Quick Find** field, then click **Custom Settings**.
2. Find **XOMSetup** and click the **Manage** link next to it. If you don't see XOMSetup, then click the **X** from among the letters at the top of the screen to filter out most of the options.
    
    ![The Custom Settings screen, with arrows pointing to the X navigation aid and the XOMSetup list item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/ompl_xom_setup.png)
    
    The four relevant settings appear along with other settings on the page.
    
    For details about each of these settings, see:
    
    ![The XOMSetup screen with a red box around the four relevant data purge items.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_purge_settings.png)
3. Click **DataPurgeJobFrequencyHours**. The XOMSetup Edit page opens.
4. Click **Edit**.
    
    ![The XOMSetup Detail screen, with a box around the Edit button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_purge_settings_edit.png)
5. Enter the value that you want in the **Value** field, then click **Save** to save the value.
    
    ![The XOMSetup Edit screen, with a box around the Value field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_purge_settings_edit_btn.png)
6. Click **Back to List** to return to the XOM Setup page.
    
    ![The XOMSetup Detail screen, with a box around the Back to List link.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_purge_settings_back.png)
7. Follow the same procedure for the other three settings.
    
    Now that you've configured the settings, it's time to schedule the job to run. Note: If you only configure the settings without scheduling the job, then no purge job will run.

[Schedule and Manage an Order Management Purge Job](https://help.salesforce.com/s/articleView?id=ind.comms_t_schedule_and_manage_an_order_management_purge_job_240187.htm&release=264.0.0&type=5 "Once the purge job settings are configured, you must schedule the job from the Vlocity XOM Administration panel. You can also stop the job from there, and view its status.")