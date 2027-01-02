---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3adc6f494d043f0bc5d7a189e072fb9320bcbfeb5600454d6ad79f3e471812d
title: CreateClaimCoveragePaymentDetail(CreateClaimCoveragePaymentDetailInput, claimId, coverageId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-createclaimcoveragepaymentdetail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insuranceclaimfamily-createclaimcoveragepaymentdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e07e3e719089fbdfa39a8b4ae94d0289b24e3ec7de3953f548ba02882964a7c6
products:
  - Insurance
---

# CreateClaimCoveragePaymentDetail(CreateClaimCoveragePaymentDetailInput, claimId, coverageId)

Create a claim coverage payment detail record.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.CreateClaimCoveragePaymentDetailRep CreateClaimCoveragePaymentDetail(ConnectApi.CreateClaimCovPaymentDetailInputRep CreateClaimCoveragePaymentDetailInput, String claimId, String coverageId)`

## Parameters

**_CreateClaimCoveragePaymentDetailInput_**

- Type: [ConnectApi.CreateClaimCovPaymentDetailInputRep](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-create-claim-coverage-payment-detail.md)
- Representation details to create the claim coverage payment detail record.

**_claimId_**

- Type: String
- ID of the claim.

**_coverageId_**

- Type: String
- ID of the claim coverage.

## Return Value

Type: [ConnectApi.CreateClaimCoveragePaymentDetailRep](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-create-claim-coverage-payment-detail.md)

## Example

Here's an example of how to invoke the Create CCPD API by using Apex.



```apex

public with sharing class CreateCCPDIPTest3 implements System.Callable {
    public Object call(String action, Map<String, Object> args) {
        System.debug('>>> Action: ' + action);
        System.debug('>>> Args: ' + JSON.serializePretty(args));

        Map<String, Object> bodyMap = new Map<String, Object>();

        // Extract 'input' and 'output'
        Map<String, Object> inputMap = (Map<String, Object>) args.get('input');
        Map<String, Object> outputMap = (Map<String, Object>) args.get('output');

        if (inputMap != null) {
            if (inputMap.containsKey('claimId') && inputMap.get('claimId') != null) {
                bodyMap.put('claimId', String.valueOf(inputMap.get('claimId')));
            }
            if (inputMap.containsKey('claimCoverageId') && inputMap.get('claimCoverageId') != null) {
                bodyMap.put('claimCoverageId', String.valueOf(inputMap.get('claimCoverageId')));
            }
            if (inputMap.containsKey('claimedAmount') && inputMap.get('claimedAmount') != null) {
                bodyMap.put('claimedAmount', String.valueOf(inputMap.get('claimedAmount')));
            }
            if (inputMap.containsKey('coveragePaymentType') && inputMap.get('coveragePaymentType') != null) {
                bodyMap.put('coveragePaymentType', String.valueOf(inputMap.get('coveragePaymentType')));
            }
            if (inputMap.containsKey('adjustedAmount') && inputMap.get('adjustedAmount') != null) {
                bodyMap.put('adjustedAmount', String.valueOf(inputMap.get('adjustedAmount')));
            }
        } else {
            System.debug('⚠️ No input map found in args');
        }

        String jsonBody = JSON.serialize(bodyMap);
        System.debug('>>> Final JSON Body: ' + jsonBody);

        String str = postDataToExternalApi(bodyMap, jsonBody);
        return outputMap.put('response', str);
    }

    public static String postDataToExternalApi(Map<String, Object> bodyMap, String jsonBody) {
        HttpRequest request = new HttpRequest();
        Http http = new Http();

        String claimId = (String) bodyMap.get('claimId');
        String claimCoverageId = (String) bodyMap.get('claimCoverageId');

        bodyMap.remove('claimId');
        bodyMap.remove('claimCoverageId');

        jsonBody = JSON.serialize(bodyMap);
        System.debug('>>> Final JSON Body: ' + jsonBody);

        if (String.isBlank(claimId) || String.isBlank(claimCoverageId)) {
            String errorMsg = 'Missing required fields - claimId: ' + claimId + ', claimCoverageId: ' + claimCoverageId;
            System.debug('⚠️ ' + errorMsg);
            return 'Error: ' + errorMsg;
        }

        // ✅ Build endpoint dynamically
        String endpoint = 'callout:invokeUW/services/data/v65.0/connect/insurance/claims/'
                          + claimId + '/coverages/' + claimCoverageId + '/payment-details';
        System.debug('>>> Dynamic Endpoint: ' + endpoint);

        request.setEndpoint(endpoint);
        request.setMethod('POST');
        request.setHeader('Content-Type', 'application/json');
        request.setTimeout(120000); // 2 mins
        request.setBody(jsonBody);

        try {
            HttpResponse response = http.send(request);

            System.debug('>>> Status Code: ' + response.getStatusCode());
            System.debug('>>> Response Body: ' + response.getBody());

            return response.getBody();
        } catch (Exception e) {
            System.debug('Exception: ' + e.getMessage());
            return 'Exception: ' + e.getMessage();
        }
    }

    // Sample test method
    public static void testCreateCCPD() {
        Map<String, Object> args = new Map<String, Object>();
        Map<String, Object> input = new Map<String, Object>();
        Map<String, Object> output = new Map<String, Object>();

        input.put('claimId', '0Zkxx000000009hCAA');
        input.put('claimCoverageId', '0kPxx000000006TEAQ');
        input.put('claimedAmount', '1200.0');
        input.put('coveragePaymentType', 'Loss');
        input.put('adjustedAmount', '1200.0');

        args.put('input', input);
        args.put('output', output);

        CreateCCPDIPTest1 test = new CreateCCPDIPTest1();
        test.call('createCCPD', args);
    }
}

```
