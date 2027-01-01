---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56afa043316f89b1a08fccc26a3ccb45044306e456ab228e49e58e407445242d
title: Use REST API or Apex Trigger to Run a Data Processing Engine Definitions (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_run_dpe_using_rest_apex.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_run_dpe_using_rest_apex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3711da1970d58110cead0b48329cce0f5a94f1da426d040e2b0454c1d6ce79d2
description: You can run Data Processing Engine definitions using REST API or Apex triggers.
products:
  - Financial Services
release: "264"
---
# Use REST API or Apex Trigger to Run a Data Processing Engine Definitions (Managed Package)

You can run Data Processing Engine definitions using REST API or Apex triggers.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

Here’s an example of how you can run a Data Processing Engine definition using REST API.

```
Api Type:REST
Method :POST
EndPoint :/services/data/v50.0/actions/custom/dataProcessingEngineAction/RBLForAUMHH
Url : https://mist66.soma.salesforce.com/services/data/v50.0/actions/custom/dataProcessingEngineAction/RBLForAUMHH
Response :[
{“actionName”:“RBLForAUMHH”,
“errors”:null,
“isSuccess”:true,
“outputValues”:{“batchJobId”:“0mdx000000000U1AAI”,“accepted”:true}}
]
```

Here’s an example of how you can run a Data Processing Engine definition using an Apex trigger.

```
public class InvokeCalcJobViaRest {
public void invokeJob(String ruleName){
Http h = new Http();
HttpRequest req = new HttpRequest();
req.setEndpoint(URL.getSalesforceBaseUrl().toExternalForm() + '/services/data/v50.0/actions/custom/dataProcessingEngineAction/'+ruleName);
req.setBody('{"inputs":[{}]}');
req.setHeader('Authorization', 'OAuth ' + UserInfo.getSessionId());
req.setHeader('Content-Type', 'application/json');
req.setMethod('POST');
HttpResponse res = h.send(req);
System.debug(res);
}
}
```