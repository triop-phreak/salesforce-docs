---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f245f1d0f823f5a0f48bf0a0515edbd13fe7610985e8de37bfe1642e75930e82
title: Deactivate the Winter ’24 Census Rating Batch Job and Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_deactivate_the_winter_24_census_rating_batch_job_and_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_deactivate_the_winter_24_census_rating_batch_job_and_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66946b2773a0af01e5ad196f4897ae7c2278c3ac5e6e39d2c51ff5a16a961afd
description: We increased the number of plans you can rate at a time with the census rating flows. To continue using the Generate Census Rating and Finish Processing Census Rating flows in your org, you must deactivate the existing batch job and flows and configure the new versions.
products:
  - Insurance
release: "264"
---
# Deactivate the Winter ’24 Census Rating Batch Job and Flows

We increased the number of plans you can rate at a time with the census rating flows. To continue using the Generate Census Rating and Finish Processing Census Rating flows in your org, you must deactivate the existing batch job and flows and configure the new versions.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important This task is required only if you used the Generate Census Rating and Finish Processing Census Rating flows with the Winter ’24 package. Skip this task if you’re using these flows for the first time with the Spring ’24 package.

1. Deactivate the Census Rating batch job.
    1. From Setup, in the Quick Find box, enter Batch Management, and then select **Batch Management**.
    2. Open the Census Rating batch job.
    3. Click Deactivate.
2. Deactivate the census rating flows.
    1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    2. Open the clone of the Generate Census Rating flow that you created for Winter ’24 in Flow Builder.
    3. Click **Deactivate**.
    4. Return to the Flows setup screen.
    5. Open the clone of the Finish Processing Census Rating flow that you created for Winter ’24 in Flow Builder.
    6. Click **Deactivate**.