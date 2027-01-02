---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3f41825b0515ac5ea659db45a61e56fa860f6c35cfac55dd1b4ff1f86962740
title: TPM_RTRReportingWrapper_AMS (Base Class)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/realtime-reporting-dev/tpm-rtr-class-tpm-rtrreportingwrapper-ams.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-rtr-class-tpm-rtrreportingwrapper-ams.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31735800e4958b6abf0c2a4095acd3bb67ccf1c4d43c6261c84e6be3d1cb21d7
products:
  - Consumer Goods
---

# TPM_RTRReportingWrapper_AMS (Base Class)

`TPM_RTRReportingWrapper_AMS` is a base Apex class that receives the payload that's constructed by filter selection in the report. The payload contains the KPIs that are defined in the report, the customer, dates, and other important attributes. It then deserializes the payload into an object that can be used in all other related classes.

**note:** Ensure that this wrapper class name is the same as the one in the Fund Amount use case. However, to incorporate this class with the fund amount scenario, modify the class.

**Sample Code**


```nolang

global with sharing class TPM_RTRReportingWrapper_AMS {
global class Periodmonth {
global Integer year;
global Integer start;
global Integer total;
}
global class InputPayload {
global List<String> accountsfids;
global List<String> productsfids;
global Periodmonth periodmonth;
global String timelevel;
global List<String> readproductsfids;
global List<String> kpis;
global String responsetype;
global Boolean error;
}
global class OutputRecord {
global String pdim;
global String kdim;
global String tdim;
global Double v;
global OutputRecord(String pdim, String kdim, String tdim, Double v) {
this.pdim = pdim;
this.kdim = kdim;
this.tdim = tdim;
this.v = v;
}
}
}
```

