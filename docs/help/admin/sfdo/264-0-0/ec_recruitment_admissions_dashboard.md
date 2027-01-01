---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa6d16374aac511693028e1985b0f1b9edd59bd7b6f6ba3acf7083cba1b9e988
title: Recruitment and Admissions Performance Center Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_recruitment_admissions_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_recruitment_admissions_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c5a93f36f2065da5dc5e800a5049cfd7ee88c404fb7baa345f3425da3611cde
description: Monitor prospective and admitted students from first inquiry through enrollment with visibility across the recruitment and admissions funnel.
products:
  - Education
release: "264"
---
# Recruitment and Admissions Performance Center Dashboard

Monitor prospective and admitted students from first inquiry through enrollment with visibility across the recruitment and admissions funnel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud, Data 360, and Tableau Next</td></tr></tbody></table>

The Recruitment and Admissions Performance Center dashboard shows the volume, conversion, and yield of the complete student journey across each stage of the recruitment and admissions funnel in the selected admissions cycle. To access the Recruitment and Admissions Performance Center dashboard, review the [Education Intelligence considerations and requirements](https://help.salesforce.com/s/articleView?id=sfdo.ec_edu_intelligence_considerations_requirements.htm&release=264.0.0&type=5 "Use the information in this section to make sure that you set up your org correctly for the installation. To support your installation and visualizations, review the requirements for your org data, Data 360, and Tableau Next.") and then [set up Education Intelligence](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_edu_intelligence.htm&release=264.0.0&type=5 "To access dashboards, visualizations, metrics, and the Education Cloud Semantic Data Model (SDM), install Education Intelligence.").

 
| KPI | Calculation |
| --- | --- |
| Applicant Count This Cycle | Total applicants who submitted an application in the selected admissions cycle. |
| Acceptance Rate | Percentage of applicants who received a decision of Admitted in the selected admissions cycle. |
| Yield Rate | Percentage of admitted applicants who accepted the offer in the selected admissions cycle. |
| Enrolled Count This Cycle | Total students enrolled in the selected admissions cycle. |

The dashboard organizes the funnel into stages. Each stage shows an overview of the stage's count and key metrics, such as conversion rate, stage velocity, and time in stage, and also trend and analysis visualizations.

 
| Stage | What It shows |
| --- | --- |
| Suspects | Key metrics for potential students, including lead quality and engagement. |
| Prospects | Key metrics for prospective students, including volume by source and location. |
| Applicants | Key metrics for applicants, including progress and admissions reviewer productivity. |
| Admitted | Key metrics for admitted students, including engagement. |
| Enrolled | Key metrics for enrolled students, including engagement and course registration. |
| Registered | Key metrics for registered students. |

The Milestone Date filter uses a different stage-specific date for each funnel stage. Each stage page shows only the records whose date falls within the selected range. For example, the Suspects page shows suspects whose academic interest received date falls within your selected range.

 
| Stage | Filter Date |
| --- | --- |
| Suspects | Academic interest received date. |
| Prospects | Academic interest received date. |
| Applicants | Application applied date. |
| Admitted | Application decision created date. |
| Enrolled | Enrollment date on the academic term enrollment record. |
| Registered | Registration date on the course offering participant record. |