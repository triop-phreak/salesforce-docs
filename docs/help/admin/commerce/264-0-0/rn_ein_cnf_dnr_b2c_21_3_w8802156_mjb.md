---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ae73e644714147424ca58961fa3ba798b5bde95a7f6e4b4c0629ace77324608
title: Configure How Long Einstein Waits Before Recommending Already Purchased Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_ein_cnf_dnr_b2c_21_3_w8802156_mjb.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_ein_cnf_dnr_b2c_21_3_w8802156_mjb.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93b70536312c7a34a5463840f96131a29e38420e94cc4e30cec208b203eaf1ef
description: Einstein Configurator now lets you define how many days a recommender waits before recommending previously purchased products. You can choose from 7, 30, 60, or 90 days. The default setting is 30 days. Previously, Einstein Configurator provided a static 30-day wait time before recommending previously purchased products. For some customers, this setting was either too short or too long.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure How Long Einstein Waits Before Recommending Already Purchased Products

Einstein Configurator now lets you define how many days a recommender waits before recommending previously purchased products. You can choose from 7, 30, 60, or 90 days. The default setting is 30 days. Previously, Einstein Configurator provided a static 30-day wait time before recommending previously purchased products. For some customers, this setting was either too short or too long.

How: You configure the product recommendation wait time for an individual recommender using [Einstein Configurator](https://configurator.cquotient.com/). Use the **Don't recommend products purchased** option in any recommender **General** tab to make your selection.