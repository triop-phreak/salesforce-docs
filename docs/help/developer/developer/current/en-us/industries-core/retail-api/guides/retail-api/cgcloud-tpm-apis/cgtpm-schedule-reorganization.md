---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5daac97b0ec031cc39057740f1845d1a8bf9a53934f536f9e5369cbd753e8f05
title: Schedule Reorganization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-tpm-apis/cgtpm-schedule-reorganization.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-schedule-reorganization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 325a06cef0a49ec52619bb650b223623185d3bacce82d91964fae811e216a127
products:
  - Consumer Goods
---

# Schedule Reorganization

Performs off-platform data cleanup and reorganization. Promotions in Salesforce that are deleted, inactive, or cancelled are removed from off-platform data. Additionally, softly deleted measure data is hard deleted.

**note:** It is recommended that this request must be run as the first step in the nightly batch chain.

**note:** The Schedule Reorganization endpoint performs data cleanup. The jobThreads parameter is not effective for this endpoint.

## Resource


```nolang
SCHEDULE_REORGANIZATION
```

## Available version

55.0

## Apex Request Example


```apex
String endpointName = 'SCHEDULE_REORGANIZATION';
String jobName = 'Reorg';
String salesOrg = '0001'; // Sales Organization name
<namespace>.OffPlatformCallout request = new <namespace>.OffPlatformCallout(endpointName, salesOrg);
<namespace>.OffplatformCalloutResponse response = request.execute(
    <namespace>.TransactionHandler.getTransactionIdentifier(), 
    new Map<String,String>(), 
    JSON.serialize(
        new Map<String, Object>{
            'jobname' => jobName, 
            'salesorg' => salesOrg,
            'batchchain' =>  String.format(
                'TPM_Calculation_Chain_{0}_{1}',
                new List<String>{
                    salesOrg,
                    System.now().format('YYYYMMdd_hhmmss')
                }
            ),
            'jobthreads' => 1
        }
    )
);
if (response.status != 200) {
    //Handle errors
}
```

