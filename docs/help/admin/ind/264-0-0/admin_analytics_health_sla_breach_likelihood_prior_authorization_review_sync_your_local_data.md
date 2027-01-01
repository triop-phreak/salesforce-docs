---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd609fc54d34bdbb74559410945177745d91769f6b256b2218c6ff514b250ebe
title: Sync Data from Necessary Objects to Generate SLA Breach Predictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_analytics_health_sla_breach_likelihood_prior_authorization_review_sync_your_local_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_analytics_health_sla_breach_likelihood_prior_authorization_review_sync_your_local_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51294ad569086c200c37190948fa6beb08eae94b76d3567c92af6780fec2da61
description: The machine learning model requires features from certain Salesforce objects to generate the SLA breach score for prior authorization requests.
products:
  - Health
release: "264"
---
# Sync Data from Necessary Objects to Generate SLA Breach Predictions

The machine learning model requires features from certain Salesforce objects to generate the SLA breach score for prior authorization requests.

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
              Revenue Intelligence for Health license and the CRM Analytics for Healthcare license</p>
          </td>

        </tr>
      </tbody>
    </table>

Add these objects and their fields to the data sync:

- Care Diagnosis
- Care Request
- Care Request Drug
- Care Request Item
- Care Request Reviewer
- Case

Ensure that these fields are synced:

 
| Object | Field |
| --- | --- |
| Care Diagnosis | Care Request ID |
| Care Diagnosis | Care Request Case ID |
| Care Request | Actual Admission Date |
| Care Request | Actual Discharge Date |
| Care Request | Admission Source |
| Care Request | Admission Type |
| Care Request | Care Request Case ID |
| Care Request | Clinical Case Type |
| Care Request | Created Date |
| Care Request | Criteria Met |
| Care Request | Cumulative Length of Stay |
| Care Request | Current Level of Care |
| Care Request | Decision Date |
| Care Request | Decision Reason |
| Care Request | Due Date |
| Care Request | Extended Request |
| Care Request | Facility Room Bed Type |
| Care Request | First Reviewer Notes |
| Care Request | General Practitioner Verbal Notification Date |
| Care Request | General Practitioner Written Notification Date |
| Care Request | Info Received Date |
| Care Request | Info Requested Date |
| Care Request | Medical Director Notes |
| Care Request | Member Date of Birth |
| Care Request | Member Written Notification Date |
| Care Request | Member Verbal Notification Date |
| Care Request | Next Review Date |
| Care Request | Par Provider |
| Care Request | Place of Service |
| Care Request | Received Date |
| Care Request | Reopened Date |
| Care Request | Requested Date |
| Care Request | Requested Length of Stay |
| Care Request | Requested Level of Care |
| Care Request | Requester Type |
| Care Request | Requesting Practitioner License |
| Care Request | Requesting Practitioner Verbal Notification Date |
| Care Request | Requesting Practitioner Written Notification Date |
| Care Request | Requesting Practitioner Specialty |
| Care Request | Review Date |
| Care Request | Scheduled Admission Date |
| Care Request | Scheduled Discharge Date |
| Care Request | Servicing Practitioner License |
| Care Request | Servicing Practitioner Specialty |
| Care Request Drug | Care Request Case ID |
| Care Request Drug | Care Request ID |
| Care Request Drug | Days Supply |
| Care Request Drug | Frequency |
| Care Request Drug | Therapy Duration |
| Care Request Drug | Units |
| Care Request Item | Ambulance Transport Type |
| Care Request Item | Care Request ID |
| Care Request Item | Care Request Case ID |
| Care Request Item | Code Type |
| Care Request Reviewer | Reviewer Type |
| Care Request Reviewer | Status |
| Case | Case Origin |
| Case | Case Reason |
| Case | Closed Date |
| Case | Owner ID |
| Case | Priority |
| Case | Status |
| Case | Type |

#### See Also

- [Add and Remove Local Salesforce Objects and Fields from Data Sync](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_salesforce_local_add_remove_objects.htm&type=5&language=en_US)