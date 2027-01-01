---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a734127584f103c4519b2568bb6e1c6b1ffad9ab630a9bb057695b559b5dcc1b
title: Get Predictions in CRM Analytics Dataflows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_prediction_dataflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_prediction_dataflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bc743d67876d76361e99ec231a50eee3c8740f0fa1dc5bc0450e753484d1b86
description: Use the prediction transformation in CRM Analytics dataflows to populate CRM Analytics datasets with predictions.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Get Predictions in CRM Analytics Dataflows

Use the prediction transformation in CRM Analytics dataflows to populate CRM Analytics datasets with predictions.

When you run a CRM Analytics dataflow with a prediction transformation, Einstein calculates and saves predicted outcomes on a row-by-row basis. The prediction transformation requires a deployed model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note To view predictions, users must have the View Einstein Discovery Recommendations permission assigned to their Salesforce account. To learn more, see [Assign Einstein Discovery Permission Sets to Users](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_setup_assign_permsets.htm&release=264.0.0&type=5 "After you have defined permission sets for Einstein Discovery users, you can assign the appropriate permission sets to individual users or groups of users. You can assign multiple permission sets to an individual user account.").

To configure predictions and improvements in dataflows, see [prediction Transformation](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_prediction_transformation.htm&release=264.0.0&type=5 "The prediction transformation produces an Einstein Discovery prediction for a dataset. Einstein Discovery uses predictive analytics, which analyzes historical data (based on data mining, machine learning, and predictive statistical modeling) to identify patterns and predict future outcomes.").