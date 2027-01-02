---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e11594cab09e1499ca5a8593eea20cf508a17315c6b2fbfbf2301c91198ed17
title: IngestExternalPolicy(IngestExternalPolicyInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/insurancepolicyadminfamily/apex-connectapi-insurancepolicyadminfamily-ingestexternalpolicy-1.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancepolicyadminfamily-ingestexternalpolicy-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfa9d22300baf7f486fbfe852be7659ac3bff73ecfc2fb6f4ce6e777a743cc7c
products:
  - Insurance
---

# `IngestExternalPolicy(IngestExternalPolicyInput)`

Import an insurance policy from an external Policy Administration System (PAS) and create the related assets, participants, coverages, and attributes.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.ExternalPolicyRepresentation IngestExternalPolicy(ConnectApi.ExternalPolicyInputRepresentation IngestExternalPolicyInput)`



## Parameters

- _IngestExternalPolicyInput_

    - : Type: [`ConnectApi.ExternalPolicyInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-external-policy.md)

      Input representation of the request to import an insurance policy from an external policy administration system.

## Return Value

Type: [`ConnectApi.ExternalPolicyRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-external-policy.md)

## Usage

Call `IngestExternalPolicy` with a `ConnectApi.ExternalPolicyInputRepresentation` that identifies the external policy and names the lifecycle operation. Set `transactionType` to `Issue` to create the policy, `Endorse` or `Renew` to create a new linked policy version, or `Cancel` to end existing policy versions. If you omit `transactionType`, the method defaults to `Issue`.

## Example

Use the `IngestExternalPolicyCallable` Apex class to import a policy from an external Policy Administration System (PAS). This class is an Apex wrapper for `ConnectApi.InsurancePolicyAdminFamily.IngestExternalPolicy`.

- Class Definition

    - : This sample Apex class calls the Ingest External Policy method.

      
      ```apex
      
      public with sharing class IngestExternalPolicyCallable implements System.Callable {
      
          public Object call(String action, Map<String, Object> args) {
              Map<String, Object> inputMap = (Map<String, Object>) args.get('input');
              Map<String, Object> outputMap = (Map<String, Object>) args.get('output');
      
              try {
                  ConnectApi.ExternalPolicyInputRepresentation input = buildBaseInput(inputMap);
      
                  if (action == 'ingestIssue') {
                      input.transactionType = 'Issue';
                      addHierarchy(input);
                  } else if (action == 'ingestEndorse') {
                      input.transactionType = 'Endorse';
                      input.priorExternalPolicyId = (String) inputMap.get('priorExternalPolicyId');
                  } else if (action == 'ingestRenew') {
                      input.transactionType = 'Renew';
                      input.renewedFromExternalPolicyId = (String) inputMap.get('renewedFromExternalPolicyId');
                  } else if (action == 'ingestCancel') {
                      input.transactionType = 'Cancel';
                      input.effectiveCancellationDate = (String) inputMap.get('effectiveCancellationDate');
                  } else {
                      return null;
                  }
      
                  ConnectApi.ExternalPolicyRepresentation result =
                      ConnectApi.InsurancePolicyAdminFamily.IngestExternalPolicy(input);
      
                  outputMap.put('result', result);
                  outputMap.put('isSuccess', result.isSuccess);
                  outputMap.put('policyId', result.policyId);
                  return result;
              } catch (Exception e) {
                  outputMap.put('error', e.getMessage());
                  return null;
              }
          }
      
          private static ConnectApi.ExternalPolicyInputRepresentation buildBaseInput(
                  Map<String, Object> inputMap) {
              ConnectApi.ExternalPolicyInputRepresentation input =
                  new ConnectApi.ExternalPolicyInputRepresentation();
              input.sourceSystem = (String) inputMap.get('sourceSystem');
              input.policyNumber = (String) inputMap.get('policyNumber');
              input.externalPolicyId = (String) inputMap.get('externalPolicyId');
              input.productCode = (String) inputMap.get('productCode');
              input.effectiveFromDate = (String) inputMap.get('effectiveFromDate');
              input.effectiveToDate = (String) inputMap.get('effectiveToDate');
              input.nameInsuredId = (String) inputMap.get('nameInsuredId');
              return input;
          }
      
          private static void addHierarchy(ConnectApi.ExternalPolicyInputRepresentation input) {
              ConnectApi.ExternalPolicyAssetInputRepresentation asset =
                  new ConnectApi.ExternalPolicyAssetInputRepresentation();
              asset.instanceKey = 'head-office';
              asset.assetName = 'Head Office';
      
              ConnectApi.ExternalPolicyParticipantInputRepresentation owner =
                  new ConnectApi.ExternalPolicyParticipantInputRepresentation();
              owner.instanceKey = 'owner-1';
              owner.participantName = 'Acme Holdings';
              owner.role = 'Policy Owner';
      
              ConnectApi.ExternalPolicyParticipantInputRepresentation beneficiary =
                  new ConnectApi.ExternalPolicyParticipantInputRepresentation();
              beneficiary.instanceKey = 'bene-1';
              beneficiary.participantName = 'Jane Roe';
              beneficiary.role = 'Beneficiary';
      
              ConnectApi.ExternalPolicyCoverageInputRepresentation propertyDamage =
                  new ConnectApi.ExternalPolicyCoverageInputRepresentation();
              propertyDamage.instanceKey = 'prop-dmg';
              propertyDamage.parentInstanceKey = 'head-office';
      
              ConnectApi.ExternalPolicyCoverageInputRepresentation fireDamage =
                  new ConnectApi.ExternalPolicyCoverageInputRepresentation();
              fireDamage.instanceKey = 'fire-dmg';
              fireDamage.parentInstanceKey = 'prop-dmg';
      
              ConnectApi.ExternalPolicyAttributeInputRepresentation attribute =
                  new ConnectApi.ExternalPolicyAttributeInputRepresentation();
              attribute.apiName = 'RootProductLimit';
              attribute.value = '250000';
      
              ConnectApi.ExternalPolicyAdditionalFieldInputRepresentation premium =
                  new ConnectApi.ExternalPolicyAdditionalFieldInputRepresentation();
              premium.fieldApiName = 'PremiumAmount';
              premium.value = '1200.00';
      
              input.assets = new List<ConnectApi.ExternalPolicyAssetInputRepresentation>{ asset };
              input.participants = new List<ConnectApi.ExternalPolicyParticipantInputRepresentation>{
                  owner, beneficiary
              };
              input.coverages = new List<ConnectApi.ExternalPolicyCoverageInputRepresentation>{
                  propertyDamage, fireDamage
              };
              input.attributes = new List<ConnectApi.ExternalPolicyAttributeInputRepresentation>{
                  attribute
              };
              input.additionalFields = new List<ConnectApi.ExternalPolicyAdditionalFieldInputRepresentation>{
                  premium
              };
          }
      }
      ```

- Issue a policy with related assets, participants, coverages, and attributes

    - : This example creates a policy and a related hierarchy in one request.

      
      ```apex
      
      IngestExternalPolicyCallable callable = new IngestExternalPolicyCallable();
      
      Map<String, Object> input = new Map<String, Object>();
      input.put('sourceSystem', 'demo-pas');
      input.put('policyNumber', 'AS-FULL-001');
      input.put('externalPolicyId', 'ext-as-full-001');
      input.put('productCode', 'autoSilver');
      input.put('effectiveFromDate', '2026-01-01');
      input.put('effectiveToDate', '2026-12-31');
      input.put('nameInsuredId', '001xx000003GYkJAAW');
      
      Map<String, Object> output = new Map<String, Object>();
      Map<String, Object> args = new Map<String, Object>();
      args.put('input', input);
      args.put('output', output);
      
      ConnectApi.ExternalPolicyRepresentation result =
          (ConnectApi.ExternalPolicyRepresentation) callable.call('ingestIssue', args);
      
      if (result != null && result.isSuccess) {
          System.debug('Policy ID: ' + result.policyId);
          System.debug('Asset count: ' + result.assetCount);
          System.debug('Participant count: ' + result.participantCount);
          System.debug('Coverage count: ' + result.coverageCount);
          System.debug('Attributes created: ' + result.attributesCreated);
      } else {
          System.debug('Error: ' + output.get('error'));
      }
      ```

- Endorse an imported policy

    - : This example issues a policy and then creates a linked endorsement version.

      
      ```apex
      
      IngestExternalPolicyCallable callable = new IngestExternalPolicyCallable();
      
      Map<String, Object> v1Input = new Map<String, Object>();
      v1Input.put('sourceSystem', 'demo-pas');
      v1Input.put('policyNumber', 'AS-END-001');
      v1Input.put('externalPolicyId', 'ext-as-end-001');
      v1Input.put('productCode', 'autoSilver');
      v1Input.put('effectiveFromDate', '2026-01-01');
      v1Input.put('effectiveToDate', '2026-12-31');
      v1Input.put('nameInsuredId', '001xx000003GYkJAAW');
      
      Map<String, Object> v1Output = new Map<String, Object>();
      Map<String, Object> v1Args = new Map<String, Object>();
      v1Args.put('input', v1Input);
      v1Args.put('output', v1Output);
      
      ConnectApi.ExternalPolicyRepresentation v1 =
          (ConnectApi.ExternalPolicyRepresentation) callable.call('ingestIssue', v1Args);
      
      Map<String, Object> v2Input = new Map<String, Object>();
      v2Input.put('sourceSystem', 'demo-pas');
      v2Input.put('policyNumber', 'AS-END-002');
      v2Input.put('externalPolicyId', 'ext-as-end-002');
      v2Input.put('productCode', 'autoSilver');
      v2Input.put('effectiveFromDate', '2026-01-01');
      v2Input.put('effectiveToDate', '2026-12-31');
      v2Input.put('nameInsuredId', '001xx000003GYkJAAW');
      v2Input.put('priorExternalPolicyId', 'ext-as-end-001');
      
      Map<String, Object> v2Output = new Map<String, Object>();
      Map<String, Object> v2Args = new Map<String, Object>();
      v2Args.put('input', v2Input);
      v2Args.put('output', v2Output);
      
      ConnectApi.ExternalPolicyRepresentation v2 =
          (ConnectApi.ExternalPolicyRepresentation) callable.call('ingestEndorse', v2Args);
      
      if (v2 != null && v2.isSuccess) {
          System.debug('Endorsed policy ID: ' + v2.policyId);
      }
      ```

- Renew an imported policy

    - : This example issues a policy and then creates a linked renewal version with a new term.

      
      ```apex
      
      IngestExternalPolicyCallable callable = new IngestExternalPolicyCallable();
      
      Map<String, Object> v1Input = new Map<String, Object>();
      v1Input.put('sourceSystem', 'demo-pas');
      v1Input.put('policyNumber', 'AS-REN-001');
      v1Input.put('externalPolicyId', 'ext-as-ren-001');
      v1Input.put('productCode', 'autoSilver');
      v1Input.put('effectiveFromDate', '2026-01-01');
      v1Input.put('effectiveToDate', '2026-12-31');
      v1Input.put('nameInsuredId', '001xx000003GYkJAAW');
      
      Map<String, Object> v1Output = new Map<String, Object>();
      Map<String, Object> v1Args = new Map<String, Object>();
      v1Args.put('input', v1Input);
      v1Args.put('output', v1Output);
      
      ConnectApi.ExternalPolicyRepresentation v1 =
          (ConnectApi.ExternalPolicyRepresentation) callable.call('ingestIssue', v1Args);
      
      Map<String, Object> v2Input = new Map<String, Object>();
      v2Input.put('sourceSystem', 'demo-pas');
      v2Input.put('policyNumber', 'AS-REN-002');
      v2Input.put('externalPolicyId', 'ext-as-ren-002');
      v2Input.put('productCode', 'autoSilver');
      v2Input.put('effectiveFromDate', '2027-01-01');
      v2Input.put('effectiveToDate', '2027-12-31');
      v2Input.put('nameInsuredId', '001xx000003GYkJAAW');
      v2Input.put('renewedFromExternalPolicyId', 'ext-as-ren-001');
      
      Map<String, Object> v2Output = new Map<String, Object>();
      Map<String, Object> v2Args = new Map<String, Object>();
      v2Args.put('input', v2Input);
      v2Args.put('output', v2Output);
      
      ConnectApi.ExternalPolicyRepresentation v2 =
          (ConnectApi.ExternalPolicyRepresentation) callable.call('ingestRenew', v2Args);
      
      if (v2 != null && v2.isSuccess) {
          System.debug('Renewed policy ID: ' + v2.policyId);
      }
      ```

- Cancel an imported policy

    - : This example issues a policy and then cancels it. Cancel ends the existing policy versions.

      
      ```apex
      
      IngestExternalPolicyCallable callable = new IngestExternalPolicyCallable();
      
      Map<String, Object> issueInput = new Map<String, Object>();
      issueInput.put('sourceSystem', 'demo-pas');
      issueInput.put('policyNumber', 'AS-CAN-001');
      issueInput.put('externalPolicyId', 'ext-as-can-001');
      issueInput.put('productCode', 'autoSilver');
      issueInput.put('effectiveFromDate', '2026-01-01');
      issueInput.put('effectiveToDate', '2026-12-31');
      issueInput.put('nameInsuredId', '001xx000003GYkJAAW');
      
      Map<String, Object> issueOutput = new Map<String, Object>();
      Map<String, Object> issueArgs = new Map<String, Object>();
      issueArgs.put('input', issueInput);
      issueArgs.put('output', issueOutput);
      
      ConnectApi.ExternalPolicyRepresentation issued =
          (ConnectApi.ExternalPolicyRepresentation) callable.call('ingestIssue', issueArgs);
      
      Map<String, Object> cancelInput = new Map<String, Object>();
      cancelInput.put('sourceSystem', 'demo-pas');
      cancelInput.put('policyNumber', 'AS-CAN-001');
      cancelInput.put('externalPolicyId', 'ext-as-can-001');
      cancelInput.put('productCode', 'autoSilver');
      cancelInput.put('effectiveFromDate', '2026-01-01');
      cancelInput.put('effectiveToDate', '2026-12-31');
      cancelInput.put('nameInsuredId', '001xx000003GYkJAAW');
      cancelInput.put('effectiveCancellationDate', '2026-07-01');
      
      Map<String, Object> cancelOutput = new Map<String, Object>();
      Map<String, Object> cancelArgs = new Map<String, Object>();
      cancelArgs.put('input', cancelInput);
      cancelArgs.put('output', cancelOutput);
      
      ConnectApi.ExternalPolicyRepresentation canceled =
          (ConnectApi.ExternalPolicyRepresentation) callable.call('ingestCancel', cancelArgs);
      
      if (canceled != null && canceled.isSuccess) {
          System.debug('Cancellation date: ' + canceled.effectiveCancellationDate);
          System.debug('Impacted policy versions: ' + canceled.impactedPolicyVersions);
      }
      ```

