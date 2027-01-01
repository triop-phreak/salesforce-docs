---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e4ed650d67d64a21ccb5aaa0183d751833eed5ec0411d83d534ebc15a1992d5
title: Set Up Single-Program Benefit Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_benefit_management_legacy_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_benefit_management_legacy_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6325f97d0f9bf6e7d46908dd6953ff56523f093cbf227a0c40882660c0811320
description: Benefit Management lets your agency's constituents can check eligibility for, apply for, and track a single benefit program, such as LIHEAP. Caseworkers determine eligibility, review applications, and disburse benefits.
products:
  - Public Sector
release: "264"
---
# Set Up Single-Program Benefit Management

Benefit Management lets your agency's constituents can check eligibility for, apply for, and track a single benefit program, such as LIHEAP. Caseworkers determine eligibility, review applications, and disburse benefits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Caseworkers determine eligibility, review applications, process changes and recertifications, and assign and disburse benefits, all within guided flows built for one program at a time, as opposed to the unified multi-program intake experience described in the following note.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note

This setup applies to the single-program Benefit Management experience, where constituents apply for and track one benefit program per application. For a unified intake experience where constituents apply for multiple benefit programs, such as SNAP and LIHEAP, in a single application, see [Unified Intake for Multiple Benefit Programs](https://help.salesforce.com/s/articleView?id=ind.aps_bm_integrated_application_parent.htm&type=5&language=en_US).

## Roles in Benefit Management

Benefit Management supports the people and tasks involved in delivering a single benefit program end to end.

 
| Who | What They Need to Do |
| --- | --- |
| Constituent | Check eligibility for a benefit program, apply for it, upload supporting documents, track application status, report life changes, recertify benefits, and view assigned benefits and payment schedules. |
| Caseworker | Review submitted applications for completeness and accuracy, determine eligibility, process changes of circumstance and recertification applications, assign benefits, and adjust or disburse them. |
| Administrator | Configure the decision matrices, expression sets, Omniscripts, integration procedures, and Experience Cloud site that power eligibility screening, intake, review, and disbursement for the program. |

## Setup at a Glance

Set up single-program Benefit Management in this order.

1. Complete the [prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_benefit_management_prerequisites.htm&type=5&language=en_US), such as enabling the required org features and permissions.
2. Set up the [eligibility assessment flow](https://help.salesforce.com/s/articleView?id=ind.psc_eligibility_assessment_flow_setup.htm&type=5&language=en_US) so constituents can screen for likely eligibility before applying.
3. Configure [automated eligibility determinations](https://help.salesforce.com/s/articleView?id=ind.psc_eligibility_determinations.htm&type=5&language=en_US) using decision matrices, expression sets, and Decision Explainer, so eligibility is calculated consistently and transparently.
4. Deploy the [Benefit Management Discovery Framework template](https://help.salesforce.com/s/articleView?id=ind.psc_deploy_benefit_management_template.htm&type=5&language=en_US) to get a starting set of assessment questions and configuration.
5. Set up the [benefit application intake flow](https://help.salesforce.com/s/articleView?id=ind.psc_benefit_application_intake_flow_setup.htm&type=5&language=en_US), so constituents can apply for the benefit program with prefilled and validated data.
6. Set up the [change of circumstances flow](https://help.salesforce.com/s/articleView?id=ind.psc_change_of_circumstances_flow_setup.htm&type=5&language=en_US) so constituents can report life changes that affect their benefits.
7. Set up the [benefit recertification flow](https://help.salesforce.com/s/articleView?id=ind.psc_benefit_recertification_flow_setup.htm&type=5&language=en_US) so constituents can renew their benefits before they lapse.
8. Set up the [benefit application review flow](https://help.salesforce.com/s/articleView?id=ind.psc_benefit_application_review_flow_setup.htm&type=5&language=en_US), so caseworkers can review, determine eligibility for, and act on submitted applications.
9. Configure a flow to [alert applicants when their application status changes](https://help.salesforce.com/s/articleView?id=ind.psc_alert_benefit_applicants.htm&type=5&language=en_US), so constituents stay informed without having to call in for updates.
10. Build the [Benefit Assistance Experience Cloud site](https://help.salesforce.com/s/articleView?id=ind.psc_build_benefit_assistance_site.htm&type=5&language=en_US) where constituents apply, recertify, report changes, and file complaints.
11. Enable caseworkers to [process benefit applications](https://help.salesforce.com/s/articleView?id=ind.psc_process_benefit_applications.htm&type=5&language=en_US), [changes of circumstance](https://help.salesforce.com/s/articleView?id=ind.psc_process_changes_of_circumstance.htm&type=5&language=en_US), [benefit assignment adjustments](https://help.salesforce.com/s/articleView?id=ind.psc_process_benefit_assignment_adjustments.htm&type=5&language=en_US), and [recertification applications](https://help.salesforce.com/s/articleView?id=ind.psc_process_benefit_recertification_applications.htm&type=5&language=en_US) using guided flows.
12. Configure how caseworkers [assign and disburse benefits](https://help.salesforce.com/s/articleView?id=ind.psc_assign_and_disburse_benefits.htm&type=5&language=en_US) to eligible applicants, either automatically on a schedule or manually.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note

Customer is solely responsible for any use of sample, example, or template benefit eligibility criteria, formulae, or similar schema provided with Benefit Management. Customer must ensure that any benefit eligibility decision-making by Customer using such sample, example, or template benefit eligibility determination tools are used: (i) only by authorized personnel of Customer; and (ii) in compliance with applicable laws and regulations to which Customer is subject.

- **[Benefit Management Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_benefit_management_prerequisites.htm&release=264.0.0&type=5)**  
    Before you set up benefit management in Public Sector, complete the prerequisites.
- **[Set Up the Eligibility Assessment Flow for Your Benefit Assistance Site](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_eligibility_assessment.htm&release=264.0.0&type=5)**  
    To specify eligibility criteria and set up the assessment, customize the Omniscript, create a decision matrix, build an expression set, and activate the Omniscript.
- **[Automate Eligibility Determinations](https://help.salesforce.com/s/articleView?id=ind.psc_benefit_expression_set_decision_explainer.htm&release=264.0.0&type=5)**  
    Use Business Rules Engine to determine benefit eligibility and the benefit amounts for qualified applicants. First, create a decision matrix that defines the income threshold based on the income and household size. Then build an expression set that uses the matrix to find benefit eligibility and calculate eligible benefit amounts. Use Decision Explainer to share the reasoning behind application decisions, eligibility determinations, and benefit amount calculations with constituents.
- **[Deploy the Benefit Management Discovery Framework Template](https://help.salesforce.com/s/articleView?id=ind.psc_deploy_benefit_mangement_discovery_framework_template.htm&release=264.0.0&type=5)**  
    Deploy version 5 or later of the Discovery Framework sample template for benefit management in Public Sector.
- **[Set Up Benefit Application Intake](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_benefit_application_using_discovery_framework.htm&release=264.0.0&type=5)**  
    Use Discovery Framework assessment questions and Omniscripts to capture information from constituents who apply for a benefit. Store assessment questions responses in Salesforce objects using Omnistudio Integration Procedures and Omnistudio Data Mappers. Capture effective start and end dates when you store income and expense data. Use Business Rules Engine to automate benefit eligibility determination.
- **[Set Up the Change of Circumstances Application Flow](https://help.salesforce.com/s/articleView?id=ind.psc_change_of_circumstances.htm&release=264.0.0&type=5)**  
    Set up a guided flow on your Experience Cloud site that constituents can use to report changes of circumstance that affect benefit or service eligibility. Review the changes in an individual application record, and adjust the services or benefits assigned to constituents as necessary.
- **[Set Up the Benefit Recertification Flow](https://help.salesforce.com/s/articleView?id=ind.psc_benefit_recertification.htm&release=264.0.0&type=5)**  
    Enable constituents to recertify for benefits on your Experience Cloud site. Show them benefits that are pending recertification and give them a guided flow to review the information that they previously provided, confirm or update details, upload supporting documents, and submit their recertification application.
- **[Set Up the Benefit Application Review Flow](https://help.salesforce.com/s/articleView?id=ind.psc_caseworker_guided_flow.htm&release=264.0.0&type=5)**  
    Configure a guided flow for caseworkers to use to check whether benefit, change of circumstances, and benefit recertification applications are complete and accurate, to determine eligibility, and to assign and adjust benefits and services.
- **[Alert Applicants When Their Benefit Application Status Changes](https://help.salesforce.com/s/articleView?id=ind.psc_alert_benefit_applicants.htm&release=264.0.0&type=5)**  
    Keep applicants informed of the progress of their benefit applications by using a flow to automatically send a desktop notification and an email to applicants when the status of their benefit application changes.
- **[Build a Benefit Assistance Experience Cloud Site in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_benefit_assistance_comm_template.htm&release=264.0.0&type=5)**  
    Create an Experience Cloud site where constituents can apply and recertify for benefits, report a change of circumstances, and file complaints.
- **[Process Benefit Applications by Using a Guided Flow](https://help.salesforce.com/s/articleView?id=ind.psc_review_discovery_framework_benefit_application.htm&release=264.0.0&type=5)**  
    Check whether an application in review is complete and accurate. Correct details based on evidence and, if necessary, return the application for additional information. When the application is complete, if the applicants are eligible, assign them a benefit amount.
- **[Process Change of Circumstance Applications by Using a Guided Flow](https://help.salesforce.com/s/articleView?id=ind.psc_review_change_of_circumstances_application.htm&release=264.0.0&type=5)**  
    Check whether a change of circumstances application is complete and accurate. Correct details based on supporting documentation and, if necessary, return the application for additional information. When the application is complete and you have confirmed the details, accept or deny the application.
- **[Process Benefit Assignment Adjustment Applications by Using a Guided Flow](https://help.salesforce.com/s/articleView?id=ind.psc_review_benefit_assignment_adjustment_application.htm&release=264.0.0&type=5)**  
    Check the changes reported. View benefit assignment details and adjust the benefit amount to match the change in circumstances.
- **[Process Benefit Recertification Applications by Using a Guided Flow](https://help.salesforce.com/s/articleView?id=ind.psc_review_recertification_application.htm&release=264.0.0&type=5)**  
    Check whether a recertification application is complete and accurate. Correct details based on supporting documentation and, if necessary, return the application for additional information. When the application is complete and you’ve confirmed the details, accept or deny the application. Renew or adjust the amount of benefits that constituents receive to match their benefit eligibility.
- **[Assign and Disburse Benefits to Eligible Applicants](https://help.salesforce.com/s/articleView?id=ind.psc_assign_benefits.htm&release=264.0.0&type=5)**  
    Assign benefits to eligible applicants and disburse the benefits by using flows in Public Sector.