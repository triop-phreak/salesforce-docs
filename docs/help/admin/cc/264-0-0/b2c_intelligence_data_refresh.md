---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2fbb33c322b629682e16980a2c75afd4134954d710279b69d3296b8d2e72d05
title: Refresh Intelligence Analytics Dashboard Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_intelligence_data_refresh.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_intelligence_data_refresh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c17664928205b098be19a438e065997d58f04a33776ac6d9f9d350f42ccbced
description: The Intelligence Analytics dashboards rely on up-to-date B2C Commerce data by regularly refreshing the data. The refresh includes running the data transforms and updating the datasets.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Refresh Intelligence Analytics Dashboard Data

The Intelligence Analytics dashboards rely on up-to-date B2C Commerce data by regularly refreshing the data. The refresh includes running the data transforms and updating the datasets.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

The Data 360 data streams refresh hourly, updating the Commerce data model objects (DMO). Schedule the data transforms to process the new and updated DMO data and bring the data into CRM Analytics. Schedule the app refresh during the installation of Intelligence Analytics.

Manually schedule an individual data transform to run more frequently than hourly. It’s recommended to set the refresh rate to 24 hours. If you do schedule jobs individually, disable the automatic data refresh to avoid overlapping job runs.

Change the schedule or refresh the data as needed on the app management tab. See [Change Your Intelligent App Settings](https://help.salesforce.com/s/articleView?id=analytics.update_intell_apps.htm&type=5&language=en_US).