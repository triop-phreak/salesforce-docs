---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc4aa7292cbc6529549d360380dbff26bb6dc5b181c7d8628eed4c6d09bd1b89
title: Use Predict Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_prediction_job_get_predictions.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_prediction_job_get_predictions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82264921c067e471959effd9211f307d231400b2c68137e456da0c86da66f305
description: A predict job enables an active model to write predictive outputs to a data model object (DMO). Create a streaming or batch job in Model Builder and use the model's outputs in Salesforce workflows.
products:
  - Data 360
release: "264"
---
# Use Predict Jobs

A predict job enables an active model to write predictive outputs to a data model object (DMO). Create a streaming or batch job in Model Builder and use the model's outputs in Salesforce workflows.

1. In AI Models (formerly Einstein Studio), click a model to view its details.
2. From the Integrations tab, create a new predict job.
3. In Predict Job Builder, select the data space and DMO where you want to store the outputs. Then click **Next**.
4. Map the model schema fields to your variables. Then click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note The inputs defined here initiate updates to your prediction when data on these fields change. To activate a predict job, you must also map all fields.
    
    1. To add a DMO for your inputs, click the object field and select **Add an object**.
    2. On Available Objects, select the object and its associated direct attributes.
    3. To add related attributes, select a default path to begin mapping your fields. Then click **Select {"default path name"}**.
    4. On Added Objects, review your objects.
    5. To remove an object that you added, click **Remove**.
    6. To see your mapped fields, click **Back to Mapping**.
5. To choose the predict job update type, select a streaming or batch job. Then click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note
    
    Streaming jobs don't support externally stored data sources such as zero copy or Bring Your Own Lake (BYOL). Only batch jobs are supported for these object types. You must keep this in mind when choosing a data source.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note Streaming predictions automatically update when input data changes. This keeps your predictions up to date. Batch predictions must be manually refreshed.
6. Define which fields initiate prediction updates, and click **Next**.
7. Review your predict job settings.
8. If you make changes, update your settings. Then click **Next**.
9. Add a job name and description, and then click **Create**.
    
    After the job is created, you can find it in Model Details.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note
    
    A new DMO is created to store predictions for streaming jobs.