---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d820c4282d6142227d984bbd186570cefca51390c50c679b0c1bc2fc87bfd677
title: Data Load Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ab_data_load_widget.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ab_data_load_widget.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 910db6b68e7e09208af058d9c97d0cc1c3b428b92729aa2c3717739b07aade37
description: In Marketing Cloud Engagement, you can work faster with the data load widget. Add up to 10 programs that load Audience Builder data.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Data Load Widget

In Marketing Cloud Engagement, you can work faster with the data load widget. Add up to 10 programs that load Audience Builder data.

Because admin and business units can run their own programs, you can configure the data load widget for three scenarios.

- Enterprise-level admin: Data loads from the enterprise admin level and feeds down to the business units.
- Business unit level admin: Each business unit uses a data loading program isolated inside each business unit.
- Combined enterprise and business unit level admin: The enterprise admin level and business units use individual data loading programs.

Configure the data load widget from the admin account. Configure the widget to display in the enterprise-level account or in a business unit account. The configuration can point to local business unit programs or up to the enterprise admin level. A business unit can’t point to another business unit.

Audience Builder excludes standard data loaders that you’re not using from the daily automation. You receive a notification about outdated or inactive dimensions. You can reactivate the data loader by saving or publishing an audience. Data for the new dimension appears the next day, following the daily automation’s next run.

- **[Configure the Data Load Widget](https://help.salesforce.com/s/articleView?id=mktg.mc_ab_configure_the_data_load_widget.htm&release=264.0.0&type=5)**  
    Follow these steps to configure the data load widget in Audience Builder in Marketing Cloud Engagement.