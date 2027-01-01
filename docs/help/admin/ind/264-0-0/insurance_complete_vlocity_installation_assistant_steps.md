---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c49af6cf01584967695e2c9bacb51474fb0a489a4167cfcecf7e5c05434cb2f6
title: Complete Vlocity Installation Assistant Steps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_complete_vlocity_installation_assistant_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_complete_vlocity_installation_assistant_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfa468138c2ed386ad692f53fe68d84bf68a9d5803e674aeca4d3246d0c8bf1d
description: To complete the installation and the configuration of Insurance do all the tasks marked New Installation Only and all the tasks not specially marked.
products:
  - Insurance
release: "264"
---
# Complete Vlocity Installation Assistant Steps

To complete the installation and the configuration of Insurance do all the tasks marked New Installation Only and all the tasks not specially marked.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note If you're installing the Insurance package in a Government Cloud org, disable the **Lock sessions to the IP address from which they originated** setting prior to using the Vlocity Installation Assistant. To learn how to disable this setting, see [Update Session Settings for the Insurance Installation in Government Cloud Orgs](https://help.salesforce.com/s/articleView?id=ind.insurance_update_session_settings_for_vlocity_insurance_and_vlocity_health_installation_in_government_cloud_orgs.htm&release=264.0.0&type=5 "To automatically add core picklist values to your Government Cloud org using the Installation Assistant, you must disable the Lock sessions to the IP address from which they originated setting.").

1. From the App Launcher, find and select **Vlocity Installation Assistant**.
2. Click the **Assistant** tab.
3. Click **Reload Steps** to see all the configuration tasks.
4. Beginning with the first task, follow the instructions to complete each task in the Assistant. You can complete some tasks automatically. For automatic tasks, click the **Complete All** button at the top to do all the tasks at once. To do automatic steps one at a time, click **Complete Step** next to each individual step. You must complete some steps manually. For manual tasks:
    1. Click **Show Instructions** next to the task.
    2. Do the task in your Insurance org, in a new tab if possible.
    3. Go back to the Vlocity Installation Assistant, and on the Instructions window click **Mark Complete**
5. After you complete all the steps, uninstall the Vlocity Installation Assistant. See [Install the Vlocity Installation Assistant](https://help.salesforce.com/s/articleView?id=ind.insurance_install_the_installation_assistant_asof242.htm&release=264.0.0&type=5 "To make it easier to configure Insurance after installing or upgrading, install the unmanaged package that contains the Installation Assistant.").

- **[Update Session Settings for the Insurance Installation in Government Cloud Orgs](https://help.salesforce.com/s/articleView?id=ind.insurance_update_session_settings_for_vlocity_insurance_and_vlocity_health_installation_in_government_cloud_orgs.htm&release=264.0.0&type=5)**  
    To automatically add core picklist values to your Government Cloud org using the Installation Assistant, you must disable the **Lock sessions to the IP address from which they originated** setting.