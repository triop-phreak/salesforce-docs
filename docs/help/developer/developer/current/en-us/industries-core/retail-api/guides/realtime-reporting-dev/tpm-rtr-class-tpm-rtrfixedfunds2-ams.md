---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a856dc837362ec357b42d1ee281b3f9d2c213838aace189c081f58907f02ada0
title: TPM_RTRFixedFunds_AMS (The Logic Class)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/realtime-reporting-dev/tpm-rtr-class-tpm-rtrfixedfunds2-ams.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-rtr-class-tpm-rtrfixedfunds2-ams.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56394b244fcd6df6d307fb6daa132282bfd96014b0252d4b448b8480b55c62c1
products:
  - Consumer Goods
---

# TPM_RTRFixedFunds_AMS (The Logic Class)

The actual logic is defined in this class. The benefit of routing to a separate third class is that the code runs only when needed.

For example, the Apex classes run only when the report contains the custom datasource and any of the KPIs defined in the custom metadata. If the report contains `fixed funds` KPIs only on the brand level, then only that particular method is run while the method that's related to categories is skipped. Also if the report contains fixed funds on brand level for only one particular template, then only this particular KPI is aggregated, calculated, and returned.

It’s important to see how to write back values to the report. For the fixed funds logic, grouping, aggregations, and calculations are performed. And when that logic is performed, the values are written back to the report. This is done by adding the values to the output list and then returning it.

The `OutputRecord` method in the wrapper class creates the output list and contains product, KPI, time, and value.

