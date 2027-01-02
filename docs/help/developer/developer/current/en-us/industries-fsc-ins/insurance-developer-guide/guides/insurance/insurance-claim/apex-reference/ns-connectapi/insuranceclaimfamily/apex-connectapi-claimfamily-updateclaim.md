---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1ffb528bca107af0401c6548e4898b46a054d5eaff37f15931b6e2d52db65fc
title: UpdateClaim(claimId, UpdateClaimInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/insuranceclaimfamily/apex-connectapi-claimfamily-updateclaim.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-claimfamily-updateclaim.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b76a18aaf83ea3e579b1bd92eef58f689cdb3ad93824ab2428d296bc8569b4d
products:
  - Insurance
---

# UpdateClaim(claimId, UpdateClaimInput)

Update the details of a specific claim.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.CreateClaimOutputRepresentation UpdateClaim(String claimId, ConnectApi.ClaimInputRepresentation UpdateClaimInput)`

## Parameters

**_claimId_**

- Type: String
- ID of the claim to update.

**_UpdateClaimInput_**

- Type: [`ConnectApi.ClaimInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-claim.md)
- Details to update the claim.

## Return Value

Type: [`ConnectApi.CreateClaimOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-create-claim-output.md)

## Example

The `UpdateClaimCallable` Apex class provides a way to update insurance claims by using the Connect API.

**Class Definition**



```apex

public with sharing class UpdateClaimCallable implements System.Callable {

    public Object call(String action, Map<String, Object> args) {
        Map<String, Object> inputMap = (Map<String, Object>) args.get('input');
        Map<String, Object> outputMap = (Map<String, Object>) args.get('output');

        if (action == 'updateClaim') {
            ConnectApi.ClaimInputRepresentation claimInput =
                (ConnectApi.ClaimInputRepresentation) inputMap.get('claimInput');
            System.debug('Starting Connect API call to update claim');

            ConnectApi.CreateClaimOutputRepresentation claimData;
            try {
                claimData = ConnectApi.ClaimFamily.updateClaim('0Zkxx00000000BJCAY', claimInput);
                System.debug('Claim updated successfully: ' + claimData);
                outputMap.put('claimData', claimData);
            } catch (Exception e) {
                System.debug('Error updating claim: ' + e.getMessage());
                outputMap.put('error', e.getMessage());
            }

            return claimData;
        }

        return null;
    }
}

```

**Usage Example**



```apex

UpdateClaimCallable callable = new UpdateClaimCallable();

// Prepare input map
Map<String, Object> input = new Map<String, Object>();

// Create ClaimInputRepresentation object
ConnectApi.ClaimInputRepresentation claimInput = new ConnectApi.ClaimInputRepresentation();
claimInput.name = 'Claim-Demo-Test-apex-update';
claimInput.claimType = 'Auto';
claimInput.lossDate = DateTime.now();
claimInput.productCode = 'AutoClaimRoot';
claimInput.claimReasonType = 'Accident';
claimInput.claimReason = 'Damage';
claimInput.lossType = 'Repairs';
claimInput.insurancePolicyId = '0YTxx000000000iGAA';
claimInput.accountId = '001xx000003GYnoAAG';
claimInput.expenseReserveAmount = 500.00;
claimInput.expenseReserveAdjustmentReason = 'Updated expense reserve';
claimInput.lossReserveAmount = 2000.00;
claimInput.lossReserveAdjustmentReason = 'Updated loss reserve';

// Additional claim fields
claimInput.additionalFields = new Map<String, Object>{ 'Severity' => 'Medium' };

// Set claim participants
ConnectApi.ClaimParticipantInputRepresentation participant1 = new ConnectApi.ClaimParticipantInputRepresentation();
participant1.action = 'update';
participant1.instanceKey = 'par1';
participant1.accountId = '001xx000003GYnoAAG';
participant1.contactId = '003xx000004WhFwAAK';
participant1.insurancePolicyParticipantId = '0aoxx00000000SQAAY';
participant1.isInjured = 'false';
participant1.roles = new List<String>{'Claimant'};

ConnectApi.ClaimParticipantInputRepresentation participant2 = new ConnectApi.ClaimParticipantInputRepresentation();
participant2.action = 'create';
participant2.instanceKey = 'par3';
participant2.contactId = '003xx000004WhFwAAK';
participant2.isInjured = 'true';
participant2.roles = new List<String>{'Claimant', 'Involved Driver'};

claimInput.participants = new List<ConnectApi.ClaimParticipantInputRepresentation>{participant1, participant2};

// Set claim items (update or create)
ConnectApi.ClaimItemInputRepresentation item1 = new ConnectApi.ClaimItemInputRepresentation();
item1.action = 'update';
item1.name = 'item1-updated';
item1.category = 'Involved Injury';
item1.productCode = 'InvolvedInjury';
item1.instanceKey = 'item1';
item1.insuredItemId = '0YWxx00000000NbGAI';
item1.insurancePolicyCoverageId = '0cYxx0000000125EAA';
item1.participantInstanceKey = 'par1';
item1.attributes = new List<ConnectApi.ClaimAttributeInputRepresentation>{
    new ConnectApi.ClaimAttributeInputRepresentation('Gender', 'Male')
};
item1.additionalFields = new Map<String, Object>{ 'Description' => null };
item1.relatedObjects = new List<ConnectApi.ClaimRelatedObjectInputRepresentation>{
    new ConnectApi.ClaimRelatedObjectInputRepresentation('001xx000003GYnoAAG', 'Account')
};

ConnectApi.ClaimItemInputRepresentation item2 = new ConnectApi.ClaimItemInputRepresentation();
item2.action = 'create';
item2.name = 'item2-created';
item2.category = 'Involved Injury';
item2.productCode = 'InvolvedInjury';
item2.instanceKey = 'item2';
item2.insuredItemId = '0YWxx00000000NbGAI';
item2.insurancePolicyCoverageId = '0cYxx0000000125EAA';
item2.participantInstanceKey = 'par2';
item2.attributes = new List<ConnectApi.ClaimAttributeInputRepresentation>{
    new ConnectApi.ClaimAttributeInputRepresentation('Gender', 'Male')
};
item2.additionalFields = new Map<String, Object>{ 'Description' => 'test added' };
item2.relatedObjects = new List<ConnectApi.ClaimRelatedObjectInputRepresentation>{
    new ConnectApi.ClaimRelatedObjectInputRepresentation('001xx000003GYnoAAG', 'Account')
};

claimInput.items = new List<ConnectApi.ClaimItemInputRepresentation>{item1, item2};

// Add claimInput to input map
input.put('claimInput', claimInput);

// Prepare output map
Map<String, Object> output = new Map<String, Object>();

// Execute updateClaim action
Map<String, Object> args = new Map<String, Object>{ 'input' => input, 'output' => output };
ConnectApi.CreateClaimOutputRepresentation claimData =
    (ConnectApi.CreateClaimOutputRepresentation) callable.call('updateClaim', args);

// Log results
System.debug('Claim Data: ' + JSON.serializePretty(claimData));
if (output.containsKey('error')) {
    System.debug('Error: ' + output.get('error'));
}

```
