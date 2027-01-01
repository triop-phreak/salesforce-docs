---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 447d81e4ba3a5ad751eddf5ef8b679e91aa6b8f9ef240f3a3b420a3f1dd376c1
title: Configure the Data Factory Utility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ab_configure_the_data_factory_utility.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ab_configure_the_data_factory_utility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3dabc7c147ef3c3f47e26ae289d9df7f0c9d828ac4eccd04df1a74dc2f308a64
description: Marketing Cloud Engagement Professional Services usually configures the Data Factory Utility as part of its original implementation.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure the Data Factory Utility

Marketing Cloud Engagement Professional Services usually configures the Data Factory Utility as part of its original implementation.

1. In Email Studio, click the **Interactions** tab.
2. Under Activities, select **Data Factory Utility**.
3. Click **Create**, and then fill in the required fields.
4. Under Drivers to operate on, select jobs for the activity.
5. Under Activity Details, enter the Override ID and the Enterprise ID for generating the billing stats field.
    1. Select the Extract, Import, and Load data options.
    2. Select the databases, or choose **Select All**.
    3. Select **Calculate counts**. By default, this setting runs all dimensions and cubes. If you don't want to run all, deselect **Run All?** and select the applicable dimensions and cubes.
    4. Select **Generate billing stats**.
    5. Save your work.
6. Add the activity to an automation.