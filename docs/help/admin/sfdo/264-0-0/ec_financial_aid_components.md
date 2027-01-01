---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4181039a039138f98515af2a9df03f44d8ea187f0866e80e27af7a6e3760947b
title: Financial Aid Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_financial_aid_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_financial_aid_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4fc7f06efd8e66fa9e07a680d2126f2f8982147541f3c24b6cca3e1ea5abd3e
description: Learn how the financial aid components display data and calculate totals for students, prospects, and staff.
products:
  - Education
release: "264"
---
# Financial Aid Components

Learn how the financial aid components display data and calculate totals for students, prospects, and staff.

## Component Overview

Add financial aid components to an Experience Cloud portal for students and prospects, or to the Person Account record page for staff. The same components are available in both contexts.

 
| Component | Description |
| --- | --- |
| Financial Aid Highlights | Shows a header that contains key financial aid fields. You can customize the background and text colors, and choose to show or hide metrics like net cost, total offered aid, total accepted aid, disbursed aid, the number of applications received, and progress status. |
| Financial Aid Overview | Shows the total cost of attendance, total aid, and cost breakdown for a student. |
| Financial Aid Awards | Shows information about awards that are part of a financial aid package, organized in Grants and Loans tabs. |
| Financial Aid Checklist | Shows a list of the tasks that a learner must complete to receive financial aid, including status badges and instructions. |
| Financial Aid Applications | Shows a student's financial aid applications and their verification statuses. |
| Financial Aid Disbursements | Shows information about paid and scheduled disbursements that are part of a financial aid package. |
| Financial Aid Notifications | Shows notifications about items affecting the financial aid package. |

## Display Logic

The financial aid components expect specific field values to display information correctly. If your source system uses different values, remap them before mapping to the DMO.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)

Important All Award Year and Academic Year fields must use the same value to represent the academic year, in the format ####-####, for example 2024-2025. The components match records across DMOs by this value. A mismatch causes missing or incorrect totals.

  
| Component | Field | Display Logic |
| --- | --- | --- |
| Financial Aid Checklist | StatusType on Required Document DMO | Recognizes Outstanding, In Review, Complete, Rejected, and Waived. Displays an unrecognized or blank value as Outstanding. Complete and Waived are terminal statuses. |
| Financial Aid Awards | AwardDisplayGroupName on Benefit DMO | Grant, Scholarship, and Workstudy awards appear under the Grants tab. Loan awards appear under the Loans tab. |
| Financial Aid Awards | AwardStatus on Benefit Assignment DMO | Displays the award's status, such as Offered, Accepted, or Disbursed. |
| Financial Aid Awards | IsCanceled on Benefit Assignment DMO | When true, shows the award at $0 and excludes it from the Total Offered Amount and Total Accepted Amount. |
| Financial Aid Awards | IsDisplayedInAgentSummary on Benefit Assignment DMO | When false, the agent's default award summary excludes the award. If the field is empty, the agent includes the award. By default, the agent also leaves canceled and declined awards out of award lists. If a student asks about canceled or declined awards, the agent includes them and shows $0.00 for their amounts. |
| Financial Aid Disbursements | DisbursementStatusCategory on Benefit Disbursement DMO | A DisbursementStatusCategory of Paid contributes to the disbursed total. A value of Scheduled contributes to the scheduled total. A blank or other value is excluded from both totals. |
| Financial Aid Overview | Category on Learner Cost Item DMO | Expects Indirect or Direct to categorize cost items in the cost breakdown. |
| Financial Aid Notifications | IsVerificationSelected and VerifiedDate on Learner Financial Aid Application DMO | Shows a verification notification when an application has IsVerificationSelected set to true with no VerifiedDate. |
| Financial Aid Notifications | Reason on Required Document DMO | Shows a notification when required documents have reasons that include packaging or disbursement and the status is not terminal. |
| Financial Aid Notifications | Benefit Disbursement Hold DMO | Shows a notification when disbursements have active holds. |

## Calculation Logic

The financial aid components calculate totals and summary values using the following formulas.

  
| Value | Source | Formula |
| --- | --- | --- |
| Total Offered Aid | OfferedAmount on Benefit Assignment DMO | Sum of OfferedAmount for all awards in the selected award year. |
| Total Accepted Aid | AcceptedAmount on Benefit Assignment DMO | Sum of AcceptedAmount for all awards in the selected award year. |
| Total Cost of Attendance | TotalEstimatedCostAmount on Learner Cost Summary DMO | Sum of TotalEstimatedCostAmount for the selected award year. |
| Estimated Cost of Attendance | Category on Learner Cost Item DMO | Total direct costs plus total indirect costs for the selected period. |
| Total Aid | OfferedAmount on Benefit Assignment DMO | Sum of Grants, Loans, and Workstudy total offered amounts. |
| Net Cost | Benefit Assignment DMO and Learner Cost Summary DMO | In Financial Aid Highlights, Total Cost of Attendance minus Total Offered Aid. In Financial Aid Overview, Total Cost of Attendance minus the total offered amount of grant and scholarship awards. |
| Disbursed to Date | DisbursedAmount on Benefit Disbursement DMO | Sum of DisbursedAmount where DisbursementStatusCategory is Paid for the selected award year. |