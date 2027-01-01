---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d66264952098ea771040b683cbcf724d819f8196ae3603fc12dc38697878c28e
title: digest Transformation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_digest_transformation.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_digest_transformation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d39ac46e5abd0b6e7cecb47fce0e4dd143c25a20dd88a13777d76c776699b0f
description: The digest transformation extracts synced connected data in a dataflow. Use it to extract data synced from an external Salesforce org, or data synced through an external connection. Use the sfdcDigest transformation to extract from your local Salesforce org.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# digest Transformation

The digest transformation extracts synced connected data in a dataflow. Use it to extract data synced from an external Salesforce org, or data synced through an external connection. Use the sfdcDigest transformation to extract from your local Salesforce org.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example

Let’s say you extract opportunity data from your company’s org in Arizona using a Salesforce external connection. To use this data in your dataflow, add a digest node specifying the connection name, object, and fields.

```
"Extract Arizona Opportunities": {
    "action": "digest",
    "parameters": {
        "connectionName": "Arizona_Sales",
        "object": "Opportunity",
        "fields": [
        {"name": "CloseDate"},
        {"name": "Amount"},
        {"name": "StageName"},
        {"name": "Name"}
      ],
    }
  },
```

- **[digest Parameters](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_digest_transformation_operation.htm&release=264.0.0&type=5)**  
    When you define a digest transformation, you set the action attribute to `digest` and specify the parameters.