---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d2a78375a965a5f1ef1ee85bf73a091e1a31459ce30248887d4fa781f0e56ce
title: Sync Data from Necessary Objects to Generate Services Pathway and Bundling Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_intelligence_services_pathway_and_bundling_recommendations_sync_local_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_intelligence_services_pathway_and_bundling_recommendations_sync_local_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 391a94aa0ea2882b6a9323245adf9f5a1a4955709f0d670139a64a913cb0f8ad
description: The Einstein Discovery model needs features from specific objects to generate the recommended list of services to include in authorization requests.
products:
  - Health
release: "264"
---
# Sync Data from Necessary Objects to Generate Services Pathway and Bundling Recommendations

The Einstein Discovery model needs features from specific objects to generate the recommended list of services to include in authorization requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud with the
              Revenue Intelligence for Health license</p>
          </td>

        </tr>
      </tbody>
    </table>

Add these objects and their fields to the data sync:

- Account
- Care Diagnosis
- Care Request
- Care Request Drug
- Care Request Extension
- Care Request Item
- Case
- Code Set
- Contact
- Healthcare Facility
- Healthcare Provider

Ensure that these fields are synced:

 
| Object | Field |
| --- | --- |
| Account | Account ID |
| Account | Account Name |
| Care Diagnosis | Care Diagnosis ID |
| Care Diagnosis | Care Request ID |
| Care Diagnosis | Case ID |
| Care Diagnosis | Code Description |
| Care Diagnosis | Code Type |
| Care Diagnosis | Code Type ID |
| Care Diagnosis | Created Date |
| Care Diagnosis | Discharge Code |
| Care Diagnosis | Discharge Code Type |
| Care Diagnosis | Effective Date |
| Care Diagnosis | End Date |
| Care Diagnosis | Healthcare Diagnosis ID |
| Care Diagnosis | Modified Code |
| Care Diagnosis | Name |
| Care Diagnosis | Primary |
| Care Diagnosis | Primary Discharge Diagnosis |
| Care Diagnosis | Record Type ID |
| Care Request | Account ID |
| Care Request | Actual Admission Date |
| Care Request | Actual Discharge Date |
| Care Request | Admission Source |
| Care Request | Admission Type |
| Care Request | Approved Length of Stay |
| Care Request | Approved Level of Care |
| Care Request | Care Request ID |
| Care Request | Case ID |
| Care Request | Clinical Case Type |
| Care Request | Contact ID |
| Care Request | Created Date |
| Care Request | Criteria Met |
| Care Request | Current Level of Care |
| Care Request | Decision Date |
| Care Request | Decision Days Remaining |
| Care Request | Decision Reason |
| Care Request | Denied Length of Stay |
| Care Request | Denied Level of Care |
| Care Request | Due Date |
| Care Request | Extended Request |
| Care Request | Facility Room Bed Type |
| Care Request | Final Level of Care |
| Care Request | Member Condition |
| Care Request | Member Date of Birth |
| Care Request | Member Gender |
| Care Request | Member ID |
| Care Request | Modified Length of Stay |
| Care Request | Modified Level of Care |
| Care Request | Name |
| Care Request | Par Provider |
| Care Request | Place of Service |
| Care Request | Quantity Type |
| Care Request | Received Date |
| Care Request | Record Type ID |
| Care Request | Requested Date |
| Care Request | Requested Length of Stay |
| Care Request | Requested Level of Care |
| Care Request | Requesting Practitioner License |
| Care Request | Requesting Practitioner Specialty |
| Care Request | Scheduled Admission Date |
| Care Request | Scheduled Discharge Date |
| Care Request | Service Date |
| Care Request | Servicing Practitioner License |
| Care Request | Servicing Practitioner Specialty |
| Care Request Drug | Approved Units |
| Care Request Drug | Care Request ID |
| Care Request Drug | Care Request Drug ID |
| Care Request Drug | Case ID |
| Care Request Drug | Clinical Determination |
| Care Request Drug | Code |
| Care Request Drug | Code Type |
| Care Request Drug | Created Date |
| Care Request Drug | Days Supply |
| Care Request Drug | Denied Units |
| Care Request Drug | Dose |
| Care Request Drug | Frequency |
| Care Request Drug | Name |
| Care Request Drug | Prescription Date |
| Care Request Drug | Status |
| Care Request Drug | Strength |
| Care Request Drug | Therapy Duration |
| Care Request Drug | Units |
| Care Request Extension | Ambulance Transport Type |
| Care Request Extension | Care Request ID |
| Care Request Extension | Care Request Extension ID |
| Care Request Extension | Case Sub Status |
| Care Request Extension | Case ID |
| Care Request Extension | Document Attachment Status |
| Care Request Extension | Healthcare Provider ID |
| Care Request Extension | Request Outcome |
| Care Request Extension | Request Type |
| Care Request Extension | Service Level |
| Care Request Extension | Service Type |
| Care Request Extension | Servicing Facility ID |
| Care Request Item | Approved Quantity |
| Care Request Item | Care Request ID |
| Care Request Item | Care Request Item ID |
| Care Request Item | Case ID |
| Care Request Item | Code Description |
| Care Request Item | Code Type |
| Care Request Item | Code Type ID |
| Care Request Item | Created Date |
| Care Request Item | Denied Quantity |
| Care Request Item | Effective Date |
| Care Request Item | End Date |
| Care Request Item | Health Care Procedure ID |
| Care Request Item | Modified Code |
| Care Request Item | Modifier |
| Care Request Item | Quantity |
| Care Request Item | Quantity Type |
| Care Request Item | Status |
| Care Request Item | Status Reason |
| Case | Case ID |
| Case | Case Number |
| Case | Closed Date |
| Case | Escalated |
| Case | Owner ID |
| Case | Parent Case ID |
| Case | Priority |
| Case | Record Type ID |
| Case | Status |
| Code Set | Code |
| Code Set | Code Set ID |
| Code Set | Name |
| Code Set | Source System |
| Code Set | System Version |
| Contact | Contact ID |
| Contact | Full Name |
| Healthcare Facility | Healthcare Facility ID |
| Healthcare Facility | Name |
| Healthcare Provider | Healthcare Provider ID |
| Healthcare Provider | Healthcare Provider Name |

#### See Also

- [Add and Remove Local Salesforce Objects and Fields from Data Sync](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_salesforce_local_add_remove_objects.htm&type=5&language=en_US)