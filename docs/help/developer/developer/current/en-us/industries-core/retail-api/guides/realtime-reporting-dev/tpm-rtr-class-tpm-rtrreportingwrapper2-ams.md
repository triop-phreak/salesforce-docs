---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 277d65ee40f6edcf1ac9b2103cede9da46040b19ed3ce1cb21b06ee6963740f6
title: TPM_RTRReportingWrapper_AMS (Base Class)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/realtime-reporting-dev/tpm-rtr-class-tpm-rtrreportingwrapper2-ams.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-rtr-class-tpm-rtrreportingwrapper2-ams.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4806e50d4b1633a05cdce68d93cbade1e5eec629e5a62a3dd7a7b2a76dfcb9a
products:
  - Consumer Goods
---

# TPM_RTRReportingWrapper_AMS (Base Class)

`TPM_RTRReportingWrapper_AMS` is a base class that contains the structures to load the input. This class contains the list of KPIs and filter criteria that you chose in the report—selected time frame or the list of customers and products. Depending on various use cases, the `payload` method can contain different attributes.

The OutputRecord method returns `product (pdim)`, `KPI (kdim)`, `time (tdim)`, and `values (v)`. The values are defined in the actual logic class, which is `TPM_RTRFunds_AMS` in this use case. For example, you can use tdim to display values on a more granular view—weeks, months, or quarters. If a report meta has monthly values, the external datasource can also provide monthly values.

**note:** Ensure that `kdim` contains the name of the fund KPI.

**Sample Code**


```nolang


global with sharing class TPM_RTRReportingWrapper_AMS
{
global class PeriodMonth {
global Integer year;
global Integer start;
global Integer total;
}
global class InputPayload{
global List <String> accountsfids;
global List <String> productsfids;
global PeriodMonth periodmonth;
global List <String> kpis;
global String responsetype;
global String callingsfuser;
}
global class OutputRecord{
global String pdim;
global String kdim;
global String tdim;
global Double v;
global OutputRecord( String pdim, String kdim , String tdim , Double v){
this.pdim = pdim;
this.kdim = kdim;
this.tdim = tdim;
this.v = v;
}
}
}
```

