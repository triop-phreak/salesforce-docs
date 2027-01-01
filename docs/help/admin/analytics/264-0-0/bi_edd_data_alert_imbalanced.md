---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d738c3fb0880567fa6cb5d23bbbd7f0ba9a45d4e89fb1ca28ef9a344a8b9c0b
title: Imbalanced Distribution Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_data_alert_imbalanced.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_data_alert_imbalanced.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e92fd56f912d9720d2a7e84c3d231a874811f9ed891329e3bc707adeb7e3ac0
description: Indicates a disproportionate ratio of observations in each class in training data.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Imbalanced Distribution Alert

Indicates a disproportionate ratio of observations in each class in training data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

## Actions to Consider

Calibrating a model on an imbalanced dataset can result in a less reliable model. To have Einstein Discovery apply class weights to your data:

- Select the variable that’s displaying an Imbalanced Distribution alert.
    
    ![Imbalanced Distribution alert.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_balance.png)
- Click **Apply class weights** or **Ignore alert**.

When you create a model version, Einstein:

- increases the frequency in the minority class by upsampling the data.
- reduces the frequency in the majority class by downsampling the data.

## Detection Methodology

Einstein Discovery automatically alerts you when it detects an imbalanced distribution.

#### See Also

- [Handle Quality Alerts](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert.htm&release=264.0.0&type=5 "Einstein Discovery displays quality alerts when it detects issues in your training data, your model’s quality metrics, or during cross-validation.")