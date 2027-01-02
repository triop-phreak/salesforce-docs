---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c62bed9ad3dba8b15eb7d74c3975968a34086987142c75ebadab395306a72413
title: Complaint Management Request Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-complaint-mgmt-request-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-complaint-mgmt-request-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9376d1a924508b139c2c69791b0c4c94564523a1ee5c2fc662c1abfbfd826f43
products:
  - Financial Services
---

# Complaint Management Request Input

Input representation of the request to create a public complaint.

## JSON Example


```nolang
{
    "assessmentId": "0U3RO0000000Cp20AE",
    "complaintInfo": {
        "incidentDate": "2022-04-07",
        "complaintType": "Information, sums/charges or product performance",
        "complaintSubType": "Product disclosure information",
        "status": "In Progress",
        "subject": "Account Annual Maintenance Charges",
        "priority": "High",
        "description": "Annual maintenance charges not disclosed upfront",
        "email": "Tody@email.com",
        "productType": "Credit Card or Prepaid Card",
        "additionalInfo": {
            "data": {
                "Comments": {
                    "value": "This case needs to be handled on priority"
                }
            }
        }
    },
    "caseInfo": {
        "accountId": "001RO000004WKi1YAG",
        "subject": "Reversal of Account Annual Maintenance Charges",
        "status": "Pending",
        "description": "Annual maintenance charges to be reversed",
        "origin": "Email",
        "reason": "Other",
        "additionalInfo": {
            "data": {
                "Priority": {
                    "value": "High"
                }
            }
        }
    },
    "caseParticipantInfo": {
        "data": [
            {
                "role": "Complainant Representative",
                "status": "Pending",
                "participantId": "001RO000004WKi1YAG",
                "preferredCallTimeFrom": "10:30:30",
                "preferredCallTimeTo": "12:30:30",
                "preferredCommunicationMode": "Email",
                "authorizationProof": "Email",
                "additionalInfo": {
                    "data": {
                        "Name": {
                          "value": "CP-0000000039"
                }
            }
        }
    },
    "documentInfo": {
        "data": [
            {
                "id": "069RO0000004YynYAE",
                "name": "Aadhar"
            },
            {
                "id": "069RO0000004p1lYAA",
                "name": "Pan",
                "typeId": ”0deRO00000000J7YAI”
            }
        ]
    },
    "shouldInclInRegulatoryRpt": true
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`assessmentId`|String|Pre-complaint assessment ID.<br/>Pre-complaint assessment contains a set of questions for the customer before creating a complaint. It helps to better understand the customer issue.|Optional|58.0|
|`caseInfo`|[Case Info Wrapper](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-case-info-wrappe.md)|Details of the case to be created to address the complaint.<br/>A case is created by default when you raise a complaint. Use this field to add more details to the case.|Optional|58.0|
|`caseParticipantInfo`|[Case Participant Info Wrapper](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-case-participant-info-wrappe.md)[]|Details of the case participant raising the complaint. <br/>A case participant can be a customer or a customer representative.|Required|58.0|
|`complaintInfo`|[Complaint Info Wrapper](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-complaint-info-wrappe.md)|Details of the complaint to be raised.|Required|58.0|
|`documentInfo`|[Document Info Attributes Wrapper](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-document-info-attributes-wrappe.md) []|Details of the documents supporting the complaint.|Optional|58.0|
|`shouldInclInRegulatoryRpt`|Boolean|Indicates whether to include the complaint in regulatory reports (`true`) or not (`false`). The default value is `false`.|Optional|58.0|

