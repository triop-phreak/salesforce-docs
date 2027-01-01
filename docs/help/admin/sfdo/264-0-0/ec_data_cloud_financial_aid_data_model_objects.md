---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f9d2f0e755694039436f4d05e25ddfd585b9b5bd7b4dd5f2691dd68612cb101
title: Financial Aid Data Model Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_data_cloud_financial_aid_data_model_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_financial_aid_data_model_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4427239352b286400a55d808f2f340e6b32f6f21c6a9076a625d73dfc73fb14
description: Map your external financial aid management system data to the Salesforce financial aid Data Model Objects (DMOs) to model the financial aid lifecycle from application to disbursement.
products:
  - Education
release: "264"
---
# Financial Aid Data Model Objects

Map your external financial aid management system data to the Salesforce financial aid Data Model Objects (DMOs) to model the financial aid lifecycle from application to disbursement.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions">
      <caption>Required Editions</caption>
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions with with these enabled licenses and add-ons:
            </p>
            <ul>
              <li>Education Cloud license</li>

              <li>Agentforce for Education add-on license</li>

              <li>Data 360 as part of an Agentforce add-on or as a standalone license</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

For the complete field-level reference for each financial aid DMO, including field labels, API names, data types, and descriptions, see the [Data 360 DMO and Mapping Guide](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-model-data.html).

Data Model Objects  
| Data Model Object | Description |
| --- | --- |
| [Learner Financial Aid Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnerfinancialaidapplicationdmo-dmo.html) | Represents a student's financial aid application, such as a FAFSA, scholarship, or grant application. |
| [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.html) | A general application object that works with the Learner Financial Aid Application DMO to store core application status data. |
| [Benefit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitdmo-dmo.html) | Represents a benefit offering or fund definition such as a Pell Grant. |
| [Benefit Assignment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitassignmentdmo-dmo.html) | Represents the award offer assigned to a student, tracking offered amounts, accepted amounts, and statuses. |
| [Required Document DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-requireddocumentdmo-dmo.html) | Represents documentation required for financial aid processing, such as tax forms or verification documents. |
| [Benefit Disbursement Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitdisbursementperioddmo-dmo.html) | Represents the payment period or academic interval during which disbursements occur. |
| [Benefit Disbursement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitdisbursementdmo-dmo.html) | Represents an actual disbursement transaction to a student. |
| [Benefit Disbursement Hold DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitdisbursementholddmo-dmo.html) | Represents a block or hold on a benefit disbursement. |
| [Learner Cost Summary DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnercostsummarydmo-dmo.html) | Represents the total estimated cost of attendance for a learner during a specific disbursement period. |
| [Learner Cost Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnercostitemdmo-dmo.html) | Represents an individual line item that makes up the total estimated costs. |
| [Learner Financial Aid Standing DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnerfinancialaidstandingdmo-dmo.html) | Represents a learner's academic standing and satisfactory academic progress status. |

## DMO Relationships

The financial aid DMOs connect to model a student's aid lifecycle, from application through disbursement. Understanding how they relate helps you map your data correctly.

- The Individual DMO is the center of the model. Every financial aid DMO links to a student through an `IndividualId` foreign key.
- A student's application is stored in the Learner Financial Aid Application DMO. Each application leads to one or more award offers in the Benefit Assignment DMO.
- Each award offer pays out through one or more disbursements in the Benefit Disbursement DMO across the academic year.
- The Benefit Disbursement Period DMO defines each payment period. Disbursements, cost summaries, and academic progress evaluations all tie to a period.
- The Learner Cost Summary DMO holds the total estimated cost for a period. The Learner Cost Item DMO holds the individual line items that make up that total, such as tuition, fees, and housing.

## Required Fields

The financial aid components and the Financial Aid agent read fields from every financial aid DMO. Map every field in these tables. If your source system doesn't store a value for a field, map the field to an empty formula field. An unmapped field can prevent Data 360 from building the data graph, or cause the components and agent to leave out a student's data. Use the same value format for every primary key and the foreign keys that reference it.

The DMOs keep the values that determine how the components behave separate from the values that they display. A few fields determine award grouping, statuses, totals, cancellation, and agent answers, so they must hold a value that the components and agent recognize. Your source system doesn't need to store these exact values. Map each one from an existing field, or derive it with a formula field on the data stream. For these values, see [Field Values to Map or Derive](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_financial_aid_data_model_objects.htm&release=264.0.0&type=5).

Data 360 uses the Individual and Contact Point Email DMOs to match each student in your financial aid system to a Person Account in Salesforce. Map the fields that your identity resolution ruleset matches on, from both your financial aid system and your Salesforce Contact data. Without these fields, identity resolution can't unify the records, and the components and agent can't find a student's financial aid data. See [Set Up Identity Resolution](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_data_360_for_education_financial_aid.htm&release=264.0.0&type=5 "Create an identity resolution ruleset that matches each student in your financial aid system to a Person Account in Salesforce. The components and agent use the unified profile to find a student's financial aid data. If the ruleset doesn't match a student, the components and agent can't show that student's financial aid data.").

Individual DMO Fields  
| Field | Description |
| --- | --- |
| Id | Primary key. The person identifier from your financial aid system. Every financial aid DMO references this value in its IndividualId field. |
| FirstName | The student's first name. The Fuzzy Name match rule compares this field. |
| LastName | The student's last name. The Fuzzy Name match rule compares this field. |
| ExternalSourceId | Set to FAM\_SYSTEM for each Individual record from your financial aid system. The value must be exactly FAM\_SYSTEM. Without this value, the components don't display the student's financial aid data. |

Contact Point Email DMO Fields  
| Field | Description |
| --- | --- |
| Id | Primary key. |
| PartyId | Foreign key to the Individual DMO. |
| EmailAddress | The student's email address. The Normalized Email match rule compares this field. |
| PrimaryFlag | Set to true for the student's primary email address. |

If your identity resolution ruleset matches on phone number or address, also map the Contact Point Phone and Contact Point Address DMOs.

The Financial Aid Applications component and verification notifications use the Learner Financial Aid Application DMO.

Learner Financial Aid Application DMO Fields  
| Field | Description |
| --- | --- |
| Id | Primary key. |
| IndividualId | Foreign key to the Individual DMO. |
| ApplicationId | Foreign key to the Application DMO. |
| LearnerFinancialAidApplicationName | A descriptive name for the application. |
| AwardYear | The academic year of the application. Use the same value as every AcademicYear and AwardYear field. |
| Type | The application type, such as FAFSA. |
| ExternalId | An identifier for the application in your financial aid system. You can compute this value with a formula field. |
| CitizenshipStatus | The student's citizenship status. |
| StudentAidIndex | The student aid index that indicates financial need. |
| IsVerificationSelected | Set to true when the application is selected for verification. The components and agent show the verification status from this value. |
| VerifiedDate | The date that the application was verified. Map this field even if it holds no data. A verification notification appears when IsVerificationSelected is true and VerifiedDate is blank. |
| VerificationTrackingGroup | The verification tracking group. Map this field even if it holds no data. You can map it to an empty formula field. |

The Application DMO stores the core application status for each learner financial aid application.

Application DMO Fields  
| Field | Description |
| --- | --- |
| Id | Primary key. |
| LearnerFinclAidApplnId | Foreign key to the Learner Financial Aid Application DMO. |
| Name | The record name. |
| ApplicationStatus | The status of the application. |
| Description | A description of the application. |
| SubmissionDateTime | The date and time that the application was received. |

The Benefit DMO defines each fund. The Financial Aid Awards component uses the Benefit DMO to group each award as a grant, scholarship, loan, or workstudy award.

Benefit DMO Fields  
| Field | Description |
| --- | --- |
| Id | Primary key. |
| Name | The name of the fund. |
| FundName | The name of the fund. |
| Description | Details about the award. |
| FundingSource | Where the funds come from, such as state, federal, institutional, or private. |
| BenefitStatus | The status of the fund. |
| LearnerFinancialAidType | The type of aid: Loan, Grant, Work-Study, or Workstudy. |
| AwardDisplayGroupName | Determines the tab that the award appears on. For values, see [Field Values to Map or Derive](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_financial_aid_data_model_objects.htm&release=264.0.0&type=5). |
| StartDateTime | The date and time that the award starts. |
| EndDateTime | The date and time that the award ends. |

The Benefit Assignment DMO represents each award offered to a student. The components and agent use this DMO for award statuses, cancellations, the agent's award summary, and the offered and accepted totals.

Benefit Assignment DMO Fields  
| Field | Description |
| --- | --- |
| Id | Primary key. |
| IndividualId | Foreign key to the Individual DMO. |
| EnrolleeId | The student who receives the award. Use the same person identifier as IndividualId. |
| BaseBenefitId | Foreign key to the Benefit DMO. |
| BenefitId | The benefit for the award. Use the same value as BaseBenefitId. |
| LearnerFinclAidApplnId | Foreign key to the Learner Financial Aid Application DMO. |
| Name | The name of the award. |
| BenefitAssignmentStatus | The award status in your financial aid system. |
| AwardStatus | The award status that the components display. For values, see [Field Values to Map or Derive](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_financial_aid_data_model_objects.htm&release=264.0.0&type=5). |
| IsCanceled | Set to true to show a canceled award at $0 and exclude it from the Total Offered Amount and Total Accepted Amount in the Financial Aid Awards component. For details, see [Field Values to Map or Derive](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_financial_aid_data_model_objects.htm&release=264.0.0&type=5). |
| IsDisplayedInAgentSummary | Set to false to exclude the award from the agent's award summary. For details, see [Field Values to Map or Derive](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_financial_aid_data_model_objects.htm&release=264.0.0&type=5). |
| OfferedAmount | The amount offered. Counts toward Total Offered Aid. |
| AcceptedAmount | The amount that the student accepted. Counts toward Total Accepted Aid. |
| AwardDate | The date that the award was offered. |
| AcceptedDate | The date that the student accepted the award. |
| RejectedDate | The date that the student rejected the award. |

The Benefit Disbursement Period DMO defines each payment period and matches financial aid records to an award year. Disbursements, cost summaries, and academic progress evaluations each link to a period.

Benefit Disbursement Period DMO Fields  
| Field | Description |
| --- | --- |
| Id | Primary key. |
| IndividualId | Foreign key to the Individual DMO. |
| BenefitDisbursementPeriodName | The name of the period. |
| AcademicYear | The academic year of the period. Use the same value as every AcademicYear and AwardYear field. |
| StartDate | The start date of the period. |
| EndDate | The end date of the period. |
| SapStatus | The student's satisfactory academic progress status. |
| EffectiveSapStatus | The student's satisfactory academic progress status after appeals and academic plans. |
| SourceSystemIdentifier | A code that identifies your financial aid system. |

The Benefit Disbursement DMO represents each payment of an award. The Financial Aid Disbursements component uses this DMO for the disbursed and scheduled totals.

Benefit Disbursement DMO Fields  
| Field | Description |
| --- | --- |
| Id | Primary key. |
| IndividualId | Foreign key to the Individual DMO. |
| BenefitAssignmentId | Foreign key to the Benefit Assignment DMO. |
| BenefitPaymentPeriodId | Foreign key to the Benefit Disbursement Period DMO. |
| Name | The name of the disbursement. |
| Description | A description of the disbursement. |
| DisbursementNumber | The reference number of the disbursement. |
| DisbursedAmount | The amount of the disbursement. Counts toward the disbursed or scheduled total. |
| DisbursementStatus | The disbursement status in your financial aid system. |
| PaymentStatus | The payment status in your financial aid system. |
| DisbursementStatusCategory | Determines whether the disbursement counts toward the disbursed or scheduled total. For values, see [Field Values to Map or Derive](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_financial_aid_data_model_objects.htm&release=264.0.0&type=5). |
| DisbursementMethod | How the funds are paid out. |
| Type | The type of disbursement. |
| ScheduledDate | The date that the disbursement is scheduled for. |
| ActualCompletionDateTime | The date and time that the disbursement was completed. |
| CreatedDate | The date and time that the record was created. |
| SourceSystemIdentifier | A code that identifies your financial aid system. |

The Benefit Disbursement Hold DMO represents a hold that blocks a disbursement. The components use this DMO for hold notifications.

Benefit Disbursement Hold DMO Fields  
| Field | Description |
| --- | --- |
| Id | Primary key. |
| IndividualId | Foreign key to the Individual DMO. |
| BenefitDisbursementId | Foreign key to the Benefit Disbursement DMO. |
| BenefitDisbursementHoldName | The name of the hold. |
| ReasonCode | The code for the hold reason. |
| ReasonDescription | A description of the hold reason. |

The Learner Cost Summary DMO holds the total estimated cost of attendance for a period. The components use this DMO for Total Cost of Attendance and Net Cost.

Learner Cost Summary DMO Fields  
| Field | Description |
| --- | --- |
| Id | Primary key. |
| IndividualId | Foreign key to the Individual DMO. |
| BenefitDisbursementPeriodId | Foreign key to the Benefit Disbursement Period DMO. |
| LearnerCostSummaryName | The name of the cost summary. |
| TotalEstimatedCostAmount | The total estimated cost for the period. |
| SourceSystemIdentifier | A code that identifies your financial aid system. |

The Learner Cost Item DMO holds each line item in a cost summary. The Financial Aid Overview component uses this DMO for the direct and indirect cost breakdown.

Learner Cost Item DMO Fields  
| Field | Description |
| --- | --- |
| Id | Primary key. |
| IndividualId | Foreign key to the Individual DMO. |
| LearnerCostSummaryId | Foreign key to the Learner Cost Summary DMO. |
| LearnerCostItemName | The name of the cost item. |
| EstimatedCostAmount | The estimated cost of the item. |
| Category | Direct or Indirect. Determines where the item appears in the cost breakdown. |
| Type | The type of cost. |
| Description | A description of the cost item. Supports rich text. |
| ExternalCode | The code for the cost item in your financial aid system. |
| SourceSystemIdentifier | A code that identifies your financial aid system. |

The Learner Financial Aid Standing DMO holds the student's satisfactory academic progress evaluation. The Financial Aid Highlights component uses this DMO for the progress status.

Learner Financial Aid Standing DMO Fields  
| Field | Description |
| --- | --- |
| Id | Primary key. |
| IndividualId | Foreign key to the Individual DMO. |
| BenefitDisbursementPeriodId | Foreign key to the Benefit Disbursement Period DMO. |
| LearnerFinancialAidStandingName | The name of the evaluation. |
| EvaluationDate | The date of the evaluation. |
| ProgressStatus | The student's satisfactory academic progress status. |
| Gpa | The student's grade point average. |
| Pace | The percentage of attempted coursework that the student completed. |
| AppealStatus | The status of the student's appeal. |
| IneligibilityReason | Why the student didn't meet the progress threshold. |
| SourceSystemIdentifier | A code that identifies your financial aid system. |

The Required Document DMO represents a document that the student must submit. The Financial Aid Checklist component uses this DMO for checklist statuses and document notifications.

Required Document DMO Fields  
| Field | Description |
| --- | --- |
| Id | Primary key. |
| IndividualId | Foreign key to the Individual DMO. |
| BenefitAssignmentId | Foreign key to the Benefit Assignment DMO. |
| RequiredDocumentName | The name of the document. |
| Description | A description of the document. |
| Instructions | How the student gets and submits the document. |
| Reason | Why the document is required. A notification appears when the reason includes "packaging" or "disbursement" and StatusType isn't Complete or Waived. |
| Comments | Processing comments. |
| Status | The document status in your financial aid system. |
| StatusType | The status that the checklist uses. For values, see [Field Values to Map or Derive](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_financial_aid_data_model_objects.htm&release=264.0.0&type=5). |
| ReceivedDate | The date that the document was received. |
| AwardYear | The academic year of the document. Use the same value as every AcademicYear and AwardYear field. |

Map or derive these values so that the components and the Financial Aid agent classify each record correctly.

Field Values to Map or Derive    
| Field | Data Model Object | Type | Values |
| --- | --- | --- | --- |
| AwardDisplayGroupName | Benefit | Text | Grant, Scholarship, Loan, or Workstudy. Grant, Scholarship, and Workstudy awards appear under the Grants tab. Loan awards appear under the Loans tab. |
| AwardStatus | Benefit Assignment | Text | The award's status, such as Offered, Accepted, or Disbursed. The components display this value. |
| IsCanceled | Benefit Assignment | Boolean | When true, the Financial Aid Awards component shows the award at $0 and excludes it from the Total Offered Amount and Total Accepted Amount. |
| IsDisplayedInAgentSummary | Benefit Assignment | Boolean | When false, the agent's default award summary excludes the award. If the field is empty, the agent includes the award. |
| DisbursementStatusCategory | Benefit Disbursement | Text | Paid or Scheduled. Paid disbursements count toward the disbursed total, and Scheduled disbursements count toward the scheduled total. A blank or other value is excluded from both totals. |
| StatusType | Required Document | Text | Outstanding, In Review, Complete, Rejected, or Waived. An unrecognized or blank value displays as Outstanding. Complete and Waived are terminal statuses. |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)

Important All `AwardYear` and `AcademicYear` fields across every DMO must use the same value to represent the academic year, in the format ####-####, for example 2024-2025. The components and agent match records across DMOs by this value. A mismatch causes missing or incorrect totals. For the field values that each component expects, see [Financial Aid Components](https://help.salesforce.com/s/articleView?id=sfdo.ec_financial_aid_components.htm&release=264.0.0&type=5 "Learn how the financial aid components display data and calculate totals for students, prospects, and staff.").