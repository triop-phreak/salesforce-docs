---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0a88beda682ba3bdcec3a32726c1ed5867ede597d8e8a5109d1edd100566d85
title: createComplaint(complaintMgmtRequestData)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/methods/apex-connectapi-icomplaintmgmtconnectfamily-createcomplaint-1.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-icomplaintmgmtconnectfamily-createcomplaint-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9db84843c0ca103115e723be0fb4cfedfee7ab5fac718d7c47b782cfc04a2e9
products:
  - Financial Services
---

# `createComplaint(complaintMgmtRequestData)`

Create a customer complaint.

## API Version

58.0

## Requires Chatter

No

## Signature

`public static ConnectApi.ComplaintMgmtOutputRepresentation createComplaint(ConnectApi.ComplaintMgmtRequestInputRepresentation complaintMgmtRequestData)`



## Parameters

- _complaintMgmtRequestData_

    - : Type: [`ConnectApi.ComplaintMgmtRequestInputRepresentation`](https://developer.salesforce.com/docs/industries/industries/input-classes/apex-connectapi-input-complaint-mgmt.md)

      Input representation of the request to create a public complaint.

## Return Value

Type: [`ConnectApi.ComplaintMgmtOutputRepresentation`](https://developer.salesforce.com/docs/industries/industries/output-classes/apex-connectapi-output-complaint-mgmt-output.md)

## Example


```nolang
ConnectApi.ComplaintMgmtRequestInputRepresentation input = new ConnectApi.ComplaintMgmtRequestInputRepresentation();
input.assessmentId='0U3RO0000000Cp20AE';

//caseInfo
ConnectApi.CaseInfoWrapper caseInfo=new ConnectApi.CaseInfoWrapper();
caseInfo.additionalInfo = new Map<String, ConnectApi.GenericObjectWrapper>();
ConnectApi.GenericObjectWrapper caseReason= new ConnectApi.GenericObjectWrapper();
                  caseReason.value='case reason';
                  caseInfo.additionalInfo.put('Reason', caseReason);
caseInfo.accountId='001RO000004WKi1YAG';
caseInfo.subject='Reversal of Account Annual Maintenance Charges';
caseInfo.status='Pending';
caseInfo.description='Annual maintenance charges to be reversed';
caseInfo.origin='Email';
caseInfo.reason='Other';
input.caseInfo = new ConnectApi.CaseInfoWrapper();

//complaintInfo
ConnectApi.ComplaintInfoWrapper complaintInfo=new ConnectApi.ComplaintInfoWrapper();
complaintInfo.incidentDate = '2022-04-07';
complaintInfo.type = 'Information, sums/charges or product performance';
complaintInfo.subType = 'Product disclosure information';
complaintInfo.status = 'In Progress';
complaintInfo.subject = 'Account Annual Maintenance Charges';
complaintInfo.priority = 'High';
complaintInfo.description = 'Annual maintenance charges not disclosed upfront';
complaintInfo.email = 'Tody@email.com';
complaintInfo.productTye = 'Credit Card or Prepaid Card';
complaintInfo.additionalInfo=new Map<String, ConnectApi.GenericObjectWrapper>();
ConnectApi.GenericObjectWrapper sourceTypeObj= new ConnectApi.GenericObjectWrapper();
                    sourceTypeObj.value=sourceType;
                    complaintInfo.additionalInfo.put('SourceType', sourceTypeObj);
input.complaintInfo = new ConnectApi.ComplaintInfoWrapper();


//caseParticipantInfo
input.caseParticipantInfo = new List<ConnectApi.CaseParticipantInfoWrapper>();
ConnectApi.CaseParticipantInfoWrapper caseParticipantInfo = new ConnectApi.CaseParticipantInfoWrapper();
caseParticipantInfo.participantId = '001RO000004KYfrYAG';
caseParticipantInfo.role = 'Complainant Representative';
caseParticipantInfo.status = 'Pending';
caseParticipantInfo.preferredCallTimeFrom = '10:30:30';
caseParticipantInfo.preferredCallTimeTo = '12:30:30';
caseParticipantInfo.preferredCommunicationMode = 'Email';
caseParticipantInfo.authorizationProof = 'Email';
input.caseParticipantInfo.add(caseParticipantInfo);

//documentInfoAttributes
ConnectApi.DocumentInfoAttributesWrapper doc1=new ConnectApi.DocumentInfoAttributesWrapper();
doc1.id='069RO00000048wfYAA';
doc1.name='PAN';
doc1.typeId='0deRO00000000J7YAI';

//documentInfoAttributesList
input.documentInfo=new List<ConnectApi.DocumentInfoAttributesWrapper>();
input.documentInfo.add(doc1);

input.shouldInclInRegulatoryRpt=true;
System.debug(ConnectApi.IComplaintMgmtConnectFamily.createComplaint(input));

```

