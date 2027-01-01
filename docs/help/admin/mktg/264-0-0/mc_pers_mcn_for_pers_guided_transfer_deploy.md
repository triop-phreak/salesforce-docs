---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11ca8169fe1e20cc09669b979a73ff661311a27f7efea1867c40783fa1960ed4
title: Deploy Your Marketing Cloud Personalization Metadata to Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_guided_transfer_deploy.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_deploy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf2d754a18d2583efecf2ce826870a74d707b287f4b36c0b12def06e9afe40b8
description: Deploy your Marketing Cloud Personalization metadata to create the Data 360 connections, data streams, and data model objects that receive your dataset’s data, including the web connector that your converted sitemap requires.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Deploy Your Marketing Cloud Personalization Metadata to Data 360

Deploy your Marketing Cloud Personalization metadata to create the Data 360 connections, data streams, and data model objects that receive your dataset’s data, including the web connector that your converted sitemap requires.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_important.png)

Important Deploy your metadata before you send a converted sitemap to Data 360. The deployment creates the web connector for your dataset. You can’t send a sitemap until the connector exists.

Before you begin, connect your dataset to your Salesforce org.

1. On the **Guided Transfer** page, go to the **Deploy** step.
2. From the **Data Space** menu, select the data space to deploy into.
    
    The menu lists each data space in the connected org with its API name and prefix, and labels the default data space.
3. To include the Amazon S3 destination that you configured, select **Include S3 connection and streams**.
4. Click **Deploy Metadata**.
5. Monitor the **Setup status** indicator and the deployment log.
    
    The status progresses from **Not completed** to **Running** to **Completed**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note While a deployment is running, you can’t change the data space or start another deployment.

When the deployment finishes, **Last completed on** and the completion date appear next to the **Setup status**. If the deployment doesn't complete, review the deployment log for component failures, resolve them, and deploy again.

#### See Also

- [Data 360 Objects Created by the Metadata Deployment](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_objects.htm&release=264.0.0&type=5 "Review the connections, data streams, and data model objects (DMOs) that a guided transfer metadata deployment creates in Data 360. Some objects are created only when you include the Amazon S3 connection or enable specific catalog types.")
- [Redeploy Metadata After Modifying the Data Model](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_redeploy.htm&release=264.0.0&type=5 "When you add, change, or remove objects and attributes in Marketing Cloud Personalization, redeploy your metadata to update Data 360.")