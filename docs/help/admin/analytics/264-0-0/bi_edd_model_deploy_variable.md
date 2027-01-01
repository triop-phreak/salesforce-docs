---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a39058238b3e96ee2ff683bb46508e2a95c63c729ae6187bf6f4fb8dc97d114
title: Select Actionable Variables for Suggested Improvements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_deploy_variable.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_deploy_variable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6f12c9da4d950e1be8ce4c6da2e0998a98468b38b549606720d1ba3a508b865
description: The suggested improvements from Einstein Discovery are recommendations that users can take action on to improve predicted outcomes. To get suggested improvements, at least one actionable variable must be selected on the model. Actionable variables represent data factors that people can control, such as deciding which marketing campaign to use for a particular customer.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Select Actionable Variables for Suggested Improvements

The suggested improvements from Einstein Discovery are recommendations that users can take action on to improve predicted outcomes. To get suggested improvements, at least one actionable variable must be selected on the model. Actionable variables represent data factors that people can control, such as deciding which marketing campaign to use for a particular customer.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note

- This screen appears for binary classification and numeric models only. It doesn’t apply to multiclass classification models.
- After you deploy this model, you can change these settings using the Model Manager. See [Edit Model Settings](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_model_edit.htm&release=264.0.0&type=5 "You can update model settings that were previously set during model deployment.").

![Deploy Model page, showing actionable variables](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_deploy_variables.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein displays variables associated with object fields to which you have access. If you don't see a variable you expect, check the field-level security settings for your user account to ensure that you have at least read access to that field in the Salesforce object.

1. To have Einstein Discovery suggest ways in which to improve a predicted outcome, select one or more variables in the list.
    
    Select only variables that can be controlled. Don’t select any fields that can’t be controlled, such as customer name or address. Einstein Discovery suggests actions based on the fields selected here.
2. Click **Next**.