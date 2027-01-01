---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bffb3d18a7bd585d2a8741de2666115b07522782f353ef9c5ec4d3fbf8e7dfc
title: Data Processing Engine for Advanced Account Forecast Calculations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aaf_admin_dpe_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aaf_admin_dpe_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 464be931dbe9089e6454ae61780aed085cf50d6268d406e0b63ca427bb05e87e
description: Advanced Account Forecasting uses Data Processing Engine to filter and aggregate data from orders, opportunities, sales agreements, location, product category, and custom objects. You can activate the out-of-the-box data processing engine jobs, or create and run your own by using existing templates.
products:
  - Manufacturing
release: "264"
---
# Data Processing Engine for Advanced Account Forecast Calculations

Advanced Account Forecasting uses Data Processing Engine to filter and aggregate data from orders, opportunities, sales agreements, location, product category, and custom objects. You can activate the out-of-the-box data processing engine jobs, or create and run your own by using existing templates.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_important.png)

Important The updated Data Processing Engine templates in Spring ’23 use the Advanced Account Forecast Set Use object instead of the Advanced Account Forecast Set Partner object to manage the forecast fact data.

- **[Data Processing Engine Templates for Advanced Account Forecasting](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_dpe_templates_aaf.htm&release=264.0.0&type=5)**  
    Use the data processing engine templates for Advanced Account Forecasting to generate, regenerate, recalculate, or roll over forecasts. Clone and use the default templates, or customize them to suit your needs. Customize these templates to include custom dimensions, such as region, or custom measures such as quarter-on-quarter revenue growth. You can also modify the calculation logic for existing measures.
- **[Run Data Processing Engine Definitions for Advanced Account Forecasting](https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_dpe_run.htm&release=264.0.0&type=5)**  
    Run a data processing engine (DPE) definition for Advanced Account Forecasting from the definition’s builder. Specify the input variables that are used for the run, such as forecast set ID. After you run the definition, the results are written back to the writeback objects in the definition, such as Advanced Account Forecast Fact.
- **[Data Processing Engine Definition Customizations for Advanced Account Forecasting (Examples)](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_dpe_customize.htm&release=264.0.0&type=5)**  
    You can clone the predefined Data Processing Engine templates and customize them according to your business needs if the predefined templates don’t meet your requirements.