---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2ad1e03ac68526055e7126f8234895a3b881da5f14a9dc4c0d0bbf7b06ad34e
title: Data Pipelines Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48baeca423e65723c17cf6d344bf867dc77015067432dff9962f09bd37207ef2
description: Data Pipelines uses some features originally built for CRM Analytics, including Data Prep and Data Manager. So it’s possible that you see certain CRM Analytics options that aren’t supported in Data Pipelines.
products:
  - Cross Cloud
release: "264"
---
# Data Pipelines Limitations

Data Pipelines uses some features originally built for CRM Analytics, including Data Prep and Data Manager. So it’s possible that you see certain CRM Analytics options that aren’t supported in Data Pipelines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Data Pipelines doesn’t support these features:

- [Sharing inheritance and security predicates for datasets](https://help.salesforce.com/s/articleView?id=analytics.bi_security_datasets_row_level.htm&type=5&language=en_US). However, if you have licenses for CRM Analytics and Salesforce Data Pipelines, you can use security predicates and sharing inheritance when using the dataset in CRM Analytics. See Datasets under Unique or Shared Features by Product in [How Salesforce Data Pipelines and CRM Analytics Work Together](https://help.salesforce.com/s/articleView?id=xcloud.sdp_interoperability.htm&release=264.0.0&type=5 "CRM Analytics and Salesforce Data Pipelines are unique products, but settings, limits, and assets sometimes are shared or interrelated when you use both products. These features are shared when you use Salesforce Data Pipelines.") for more information.
- [Packaging](https://help.salesforce.com/articleView?id=analytics.bi_packaging_package.htm&type=5&language=en_US)
- Live Connections

If you purchase CRM Analytics and Data Pipelines, you can use security predicates after the recipe generates the dataset, by editing the dataset in CRM Analytics.

Some Data Pipelines user interface labels, messages, and documentation aren’t localized yet—they’re available in English only.

Data Pipelines can support encryption that enhances security for Salesforce customers. It extends encryption capabilities to the data at rest that’s stored in datasets in the Salesforce file system. To enable Encryption in Salesforce Data Pipelines, you must be approved by the CRM Analytics Encryption Product Manager. Your org must have a Shield Platform Encryption tenant secret. For more information, see [CRM Analytics Encryption](https://help.salesforce.com/articleView?id=analytics.bi_analytics_encryption.htm&type=5&language=en_US).

## Marketing Cloud Engagement Limitations

Data sync for the JourneyActivity object isn’t supported. To bring in data from the JourneyActivity object, you can query the JourneyActivity view and add that data into a data extension. You can then import the data extension into Data Pipelines and sync it. If the JourneyActivity object contains a large amount of data, create multiple data extensions for import into Data Pipelines. For more information, see [Salesforce Data Extensions in Marketing Cloud Connect](https://help.salesforce.com/s/articleView?id=mktg.mc_co_salesforce_data_extensions.htm&type=5&language=en_US).