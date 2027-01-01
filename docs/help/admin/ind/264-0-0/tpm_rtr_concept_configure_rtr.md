---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6383686ae223250cc4b138df5fe6af980dcfb9641444e11b4c09a1c5ec5ff8bb
title: Configure a Real-Time Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_rtr_concept_configure_rtr.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_configure_rtr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 052148567b48f75933f38fe362d5f4010b9482bacc0cc7720844b242d2cb1651
description: Configure a real-time report by defining KPIs, report dimensions, and metadata, then build a Lightning page to display or embed it.
products:
  - Consumer Goods
release: "264"
---
# Configure a Real-Time Report

Configure a real-time report by defining KPIs, report dimensions, and metadata, then build a Lightning page to display or embed it.

To configure a report, first design KPIs for reporting. Then, create report dimensions to define the attributes of relevant objects that can be shown in a report.

To show attributes in a report, from the list of attributes defined in a report dimension, add the relevant attributes in the report’s metadata. Also, in the report metadata of a report add relevant KPIs, time granularity, and details about how data is filtered, aggregated, and shown in the report.

Finally, create a Lightning Component App page, and then add the relevant Lightning Web components to the page. You can also embed a report in a promotion record page.

- **[Design KPIs](https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_design_kpis.htm&release=264.0.0&type=5)**  
    With appropriate KPI design, you can view real-time updates in real-time report without any KPI mappings or interfaces involved.
- **[Configure Report Dimension](https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_dimension_meta.htm&release=264.0.0&type=5)**  
    For every sales org, you can define only one instance of a specific report dimension. For example, a sales organization can have only one product report dimension.
- **[Create a Report Metadata](https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_acc_report_metadata.htm&release=264.0.0&type=5)**  
    Create an RTR Report Configuration record and enter a JSON configuration that defines the datasources, attributes, filters, and UI mapping used to filter, aggregate, and display report data.
- **[Create a Lightning App Page](https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_acc_report_create_lightningapp.htm&release=264.0.0&type=5)**  
    To view a real-time report, create a Lightning App page.
- **[Embed Reports on Promotion Record Page](https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_embedding_rtr_reports.htm&release=264.0.0&type=5)**  
    To see the impact of a promotion on an account plan, embed an account plan real-time report on the Promotion page. The report appears at the top of a promotion record and the KPIs can be filtered—for example, by the promotion record's account and year.