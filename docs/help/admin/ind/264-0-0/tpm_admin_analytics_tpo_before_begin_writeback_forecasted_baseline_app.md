---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32b3d5aad2cc295e5687b7de735694c8ef5698edac70d902f4cad9d9a8a0dfde
title: Before You Begin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_tpo_before_begin_writeback_forecasted_baseline_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_before_begin_writeback_forecasted_baseline_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdff4bca204827be3bdc1a402179e89f531917d9b76b7698cd65615241eca020
description: Before configuring the Writeback Forecasted Baseline Sales Units app, complete the following prerequisites.
products:
  - Consumer Goods
release: "264"
---
# Before You Begin

Before configuring the Writeback Forecasted Baseline Sales Units app, complete the following prerequisites.

Before you configure the Writeback Forecasted Baseline Sales Units app, complete these tasks:

- [Assign Permissions](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_before_begin_baseline_forecast.htm&release=264.0.0&type=5 "Before configuring the app, assign permission sets to administrators and users and activate CRM Analytics and the Scoring Framework.")
- [Configure the Baseline Sales Volume Forecast App](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_create_writeback_forecasted_baseline_app.htm&release=264.0.0&type=5 "Create a CRM Analytics app using the Writeback Forecasted Baseline Sales Units template.")
- [Configure the Predict Sales Uplift Volume App](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_create_predict_uplift_app.htm&release=264.0.0&type=5 "Create and set up a template configuration in Scoring Framework to install a customizable CRM Analytics app that generates predictions on the sales uplift volume.")
- [Create a Salesforce Output Connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_output_salesforce.htm&type=5&language=en_US).
- [Create Amazon S3 Connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_output_amz_s3.htm&type=5&language=en_US) (Create the Amazon S3 connection only when S3 Writeback is required.)
- Configure a S3 connection and S3 folder. (Optional)
- If you are using Mulesoft to support the extraction, transformation, and loading of predictive baseline data from Salesforce CRM Analytics into Hyperforce, ensure that the S3 configuration in the MuleSoft properties file aligns with ForecastedSales and ForecastWeek datasets in CRM Analytics.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Salesforce recommends using Mulesoft as a middleware to integrate data for predictions. However, users can use custom solutions if preferred.

- Users can create multiple Baseline and Uplift apps using the scoring framework for different configurations of sales organizations, accounts, and products. Once the users have finalized the apps and the models, end users can make use of the Writeback Forecasted Baseline Sales Units template and get the recipe (Get Latest Model and Dataset Details ), which they can edit by adding additional datasets for writing back the data to TPO UP Account Category to Model. However, the recipe created out of the box will contain only two datasets from two apps for writing back. Once the recipe (Get Latest Model and Dataset Details) is generated users need to run the recipe after making the final adjustments based on their specific requirements.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note If additional apps are required, edit the recipe to meet the unique business requirements.

- If users intend to push the forecasted data to Hyperforce and are using Mulesoft as the integration tool, with S3 acting as the data storage component, a pre-built sample recipe (Get Latest Forecasted Baseline Sales Units) is available out of the box with the Writeback Forecasted Baseline Sales Units template. users can modify the recipe and run it according to their requirements.

#### See Also

- [Amazon S3 Connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_output_amz_s3.htm&type=5&language=en_US)
- [_Mulesoft Help_: MuleSoft Accelerator for Consumer Goods](https://www.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-consumergoods/minor/5.0/pages/uo5-830/Use%20case%204%20-%20Trade%20promotion%20optimization/)