---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45de8c7954501dd8f34b3829ac5b8cae45c7cc35f5b543ae87444305394f3fbb
title: ProcessPolicyLimits(ProcessPolicyLimitsInput, claimId, coverageId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/insuranceclaimfamily/apex-connectapi-insuranceclaimfamily-processpolicylimits.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insuranceclaimfamily-processpolicylimits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92d1f25c424da69cce19eefd0e3788afc963f033a7db2534c2f920cbf8f0541f
products:
  - Insurance
---

# ProcessPolicyLimits(ProcessPolicyLimitsInput, claimId, coverageId)

Process the policy limits for a loss item in a claim by using the current standings of the insurance policy limits.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.ProcessPolicyLimitsRepresentation ProcessPolicyLimits(ConnectApi.ProcessPolicyLimitsInputRepresentation ProcessPolicyLimitsInput, String claimId, String coverageId)`

## Parameters

**_ProcessPolicyLimitsInput_**

- Type: [`ConnectApi.ProcessPolicyLimitsInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-process-policy-limits.md)
- JSON object that contains details for processing the policy limits.

**_claimId_**

- Type: String
- ID of the claim.

**_coverageId_**

- Type: String
- ID of the claim coverage.

## Return Value

Type: [`ConnectApi.ProcessPolicyLimitsRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-process-policy-limits.md)

## Example

Here's an example of how to invoke the Process Policy Limits API by using Apex.



```apex
public with sharing class PostApiCalloutProcessLimitTest implements System.Callable {
public Object call(String action, Map<String, Object> args) {
System.debug('>>> Action: ' + action);
System.debug('>>> Args: ' + JSON.serializePretty(args));
Map<String, Object> bodyMap = new Map<String, Object>();
// Extract 'input' from args
Map<String, Object> inputMap = (Map<String, Object>)args.get('input');
Map<String, Object> outputMap = (Map<String, Object>)args.get('output');
String claimId;
String claimCoverageId;
String CLAIM_ID = 'claimId';
String CLAIM_COVERAGE_ID = 'claimCoverageId';
String ADJUSTED_AMOUNT = 'adjustedAmount';
String LIMIT_UNIT_COUNT = 'limitUnitCount';
String BENEFIT_NAME = 'benefitName';
if (inputMap != null) {
if (inputMap.containsKey(ADJUSTED_AMOUNT) &&
inputMap.get(ADJUSTED_AMOUNT) != null) {
bodyMap.put(ADJUSTED_AMOUNT,
String.valueOf(inputMap.get(ADJUSTED_AMOUNT)));
} if (inputMap.containsKey(LIMIT_UNIT_COUNT) &&
inputMap.get(LIMIT_UNIT_COUNT) != null) {
bodyMap.put(LIMIT_UNIT_COUNT,
String.valueOf(inputMap.get(LIMIT_UNIT_COUNT)));
} if (inputMap.containsKey(BENEFIT_NAME) && inputMap.get(BENEFIT_NAME) != null)
{

bodyMap.put(BENEFIT_NAME, String.valueOf(inputMap.get(BENEFIT_NAME)));
} if (inputMap.containsKey(CLAIM_ID) && inputMap.get(CLAIM_ID) != null) {
claimId = String.valueOf(inputMap.get(CLAIM_ID));
} if (inputMap.containsKey(CLAIM_COVERAGE_ID) &&
inputMap.get(CLAIM_COVERAGE_ID) != null) {

claimCoverageId = String.valueOf(inputMap.get(CLAIM_COVERAGE_ID));
}
}

String jsonBody = JSON.serialize(bodyMap);
System.debug('>>> Final JSON Body: ' + jsonBody);
System.debug('>>> Claim Id : ' + claimId);
System.debug('>>> Claim Coverage Id : ' + claimCoverageId);
String str = postDataToExternalApi(jsonBody, claimId, claimCoverageId);
return outputMap.put('response', str);
}
public static String postDataToExternalApi(String jsonBody, String claimId, String
claimCoverageId) {
HttpRequest request = new HttpRequest();
Http http = new Http();

// Endpoint for Process Limits
String url = 'callout:invokeUW/services/data/v65.0/connect/insurance/'

+ 'claims/' + claimId + '/coverages/' + claimCoverageId + '/process-limits';

request.setEndpoint(url);
request.setMethod('POST');
request.setHeader('Content-Type', 'application/json');
request.setTimeout(120000); // 2 mins timeout
request.setBody(jsonBody);
System.debug('>>> Calling Process Limits API');
System.debug('>>> Calling Endpoint : ' + url );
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
}

```
