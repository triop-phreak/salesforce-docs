---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a192de014ab0a16bb1f6253ea125ebc2d25730ffc58f4f693d9e83e230abfb1
title: View and Manage a Model’s Update History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_manager_model_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_model_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5a76086119c981801d202a5eb3887264e22935dd02ce372248e7eb3404965ad
description: A model can undergo many updates over the course of its lifecycle. Factors such as altered business circumstances, new and better data, and improved model settings can motivate the creation and deployment of a new model version. To help you keep track of all these versions, examine a model’s version history so that you know exactly when it was updated and by whom, and whether it is scheduled for an upcoming refresh job. For models that aren’t performing as expected, you can revert to a previous version that performs better. You can retrieve and investigate the underlying settings associated with a particular model version.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# View and Manage a Model’s Update History

A model can undergo many updates over the course of its lifecycle. Factors such as altered business circumstances, new and better data, and improved model settings can motivate the creation and deployment of a new model version. To help you keep track of all these versions, examine a model’s version history so that you know exactly when it was updated and by whom, and whether it is scheduled for an upcoming refresh job. For models that aren’t performing as expected, you can revert to a previous version that performs better. You can retrieve and investigate the underlying settings associated with a particular model version.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

1. [View a Prediction Definition](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_view.htm&release=264.0.0&type=5 "Manage a prediction definition and its associated models.") in Model Manager.
2. [View a Model](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_model_view.htm&release=264.0.0&type=5 "You can view a model deployed in your org.").
3. In the side panel, click the **History** tab.
    
    ![Model Manager side panel, showing the History tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_model_history.png)
4. To view the model version, or to reset the model to a different version, in the **Update History** list, click the menu and choose the action you want.
    
    ![Model Manager side panel, model history, showing menu commands](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_model_history_menu.png)