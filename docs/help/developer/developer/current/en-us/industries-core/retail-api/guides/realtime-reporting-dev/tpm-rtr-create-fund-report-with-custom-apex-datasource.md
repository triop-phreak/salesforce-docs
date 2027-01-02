---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33df0eda744903c03b6004f4307f5afa3cc77b28889b05f0140ad900b5ad9489
title: Create a Fund Report with Custom Apex Datasources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/realtime-reporting-dev/tpm-rtr-create-fund-report-with-custom-apex-datasource.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-rtr-create-fund-report-with-custom-apex-datasource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 137d4e25179e7489fe1afa251382130b40e1c3dcb44181f4e586882318feb639
products:
  - Consumer Goods
---

# Create a Fund Report with Custom Apex Datasources

The data that's required for the reports is available on a Hyperforce server and is interfaced via regular data sources such as AccountMonthlyMeasures or AccountWeeklyMeasures.

If you want to integrate KPI values that's obtained from other sources such as a Salesforce attribute, use Real Time Report (RTR) to add a custom datasource. A custom datasource is an Apex endpoint that delivers KPI values to the report.

RTR offers you these custom data sources:

-   RTRSalesforceMonthlyMeasures: Used to integrate monthly values for KPIs.
-   RTRSalesforceWeeklyMeasures: Used to integrate weekly values for KPIs.

Depending on your report, you can use either weekly or monthly custom data sources to fetch KPIs for that time level. Ensure that you also implement an Apex endpoint that corresponds to these data sources that can deliver these KPIs in the corresponding time granularity (week or month).

**Snippet to Define Custom Datasources**


```nolang

"datasources": [
      {
      "name": "AccountMonthlyMeasures"
      },
      {
      "name": "RTRSalesforceMonthlyMeasures"
      }
      ],
```

In addition to defining the datasource in the report configuration, ensure that you also create a base Apex class (based on your use case) and a logic Apex class.

