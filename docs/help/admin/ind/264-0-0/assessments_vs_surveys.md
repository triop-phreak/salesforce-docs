---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b51eda9b5ca633492f4d2b0b99d27119c79b86f578584c12f1285805d79f80b1
title: Assessments vs Surveys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/assessments_vs_surveys.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.assessments_vs_surveys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 615a0b90cf8928e33ed8a2660c93ead4c8458aa44330d2d24bacb1f235d2da51
description: Both Assessments and Salesforce Surveys for Health Cloud help you to improve care management by gathering feedback from patients and members. Compare the capabilities of each feature to decide which one best meets your requirements.
products:
  - Health
release: "264"
---
# Assessments vs Surveys

Both Assessments and Salesforce Surveys for Health Cloud help you to improve care management by gathering feedback from patients and members. Compare the capabilities of each feature to decide which one best meets your requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              or Life Sciences Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

  
|   | Assessments | Salesforce Surveys for Health Cloud |
| --- | --- | --- |
| **Primary use case** | Detailed intake and assessment of patients and members to drive engagement and improve quality of care. For example, a care transition assessment to ensure coordinated and safe care after discharge from inpatient care. | Collecting feedback from patients and members after an interaction. For example, a post-surgery survey to determine patient satisfaction. |
| **Powered by** | Discovery Framework and Omnistudio | Salesforce standard objects |
| **Formatting flexibility** | Full power of Omnistudio can be applied | Can control page formatting and backgrounds |
| **Branching** | Powerful branching logic within Omniscript | Inter-page branching is supported, but not branching within a page |
| **Read/Write from Salesforce data** | High - Can use Omniscripts for complex read/write operations | Medium - Uses the Data Mapper |
| **Administration** | Administered by a care coordinator over the phone or in person, or sent to the patient/member from Health Cloud using email | Sent to the patient/member using email |
| **Question sets** | Yes | No |
| **Question version management** | Yes | No |
| **Updating a question updates all associated Assessments** | Yes | No |
| **Scoring** | Yes | No |

#### See Also

- [_Salesforce Help_: Distribute Surveys](https://help.salesforce.com/s/articleView?id=xcloud.concept_distribute_surveys_overview.htm&type=5&language=en_US)