---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18a48ce1cd641aef0887ea4a18a102a37cfa6b8414e6cc455c547e963f718276
title: Dynamic Assessments in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_setup_use_dynamic_assessments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_setup_use_dynamic_assessments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efd215b37ad4c08d5dbc5a507b8e23dd7434106100288d1ed1b49eb49107ca5e
description: Design Dynamic Assessments that provide a responsive and streamlined way to capture information and provide your users with flexibility over onsite or virtual inspections, investigations, and evaluations.
products:
  - Public Sector
release: "264"
---
# Dynamic Assessments in Public Sector

Design Dynamic Assessments that provide a responsive and streamlined way to capture information and provide your users with flexibility over onsite or virtual inspections, investigations, and evaluations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

The path to compliance requires more than checking off a series of sequential boxes on a form. Agencies and departments that oversee regulatory compliance; deliver programs, benefits, and grants; collect and track evidence for case proceedings; and hire employees all perform complex evaluations of sites, situations, and applicants. There’s no better way to conduct evaluations that are complete, accurate, and consistent—even for the most complex appraisals—than to use Dynamic Assessments.

Dynamic Assessments are built on Discovery Framework, which is a data model of objects for collecting data through Omniscript forms. Dynamic Assessments leverage an additional object, Omni Assessment Task. Omni assessment tasks store the assessment questions as well as the Omniscript conditional logic that sequences them. Omni assessment tasks also connect assessments to visits and, by extension, to regulatory enforcement objects. Finally, you can include omni assessment tasks in action plans to create a checklist of tasks and questions for an inspector, investigator, compliance officer, caseworker, or other staff member to use to complete a Dynamic Assessment.

You can configure Dynamic Assessments for these objects.

  
| Object | Phone-based or Virtual Dynamic Assessment | Onsite Visit-based Dynamic assessment |
| --- | --- | --- |
| Account | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) |   |
| Application Form Evaluation | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) |   |
| Business License | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) |
| Business License Application | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) |
| Care Plan | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) |   |
| Case | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) |
| Contact | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) |
| Custody Item | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) |   |
| Funding Award | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) |
| Funding Award Requirement | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) |
| Individual Application | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) |
| Program | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) |   |
| Public Complaint | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) |
| Referral | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) |   |
| Vetting Procedure Evaluation | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) |   |
| Visit | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) | N/A |
| Custom objects | ![Checkmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_checkmark_icon.png) |   |

Dynamic Assessments support these common use cases.

**Inspections**

Because Dynamic Assessments can be used with visits and connect to regulatory enforcement objects, they’re ideally suited for onsite inspections for license and permit applications. For example, when someone applies for a permit to open a salon, the business license application approval process requires an inspector to conduct a site visit to confirm that the salon meets various safety requirements, such as having fire extinguishers onsite. However, the number of required fire extinguishers depends on the size of the establishment. For an inspection like this, a Dynamic Assessment guides the inspector through questions and tasks that incorporate relevant dependencies. Inspectors can see relevant regulatory codes as they conduct the assessment, and record violations and violation enforcement actions during their visit.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note In this documentation, we use the salon fire safety inspection example to demonstrate how to set up a Dynamic Assessment. Look for the example element on each Dynamic Assessment setup task.

**Social Program Management**

The complaint intake flow in Public Sector is based on a Dynamic Assessment. Intake officers or other staff members use the flow to capture the details of an incident when someone reports a health, safety, or well-being concern for a member of the community. The flow saves the information in a public complaint record. When incidents require additional investigation, use a Dynamic Assessment to further evaluate the severity of the complaint and determine the programs and benefits that can assist affected individuals. Create Dynamic Assessments to assess an individual’s need for a care plan, and to evaluate an individual’s progress toward accomplishing their goals and achieving positive outcomes.

**Investigative Case Management**

Conduct Dynamic Assessments for public complaints to evaluate allegations, admissibility of evidence, and the severity of the complaints. Create Dynamic Assessments based on cases to evaluate all the steps of the investigation, violation severity, and risk. Create Dynamic Assessments based on custody items to evaluate an item’s relevance and whether it qualifies for a court proceeding.

**Grantmaking**

Use Dynamic Assessments to conduct required site visits and grant audits. Connect assessment questions to regulatory code violations and violation enforcement actions so that compliance offers or grantees can follow up on identified issues. For Grantmaking, Dynamic Assessments are most often related to funding awards, funding award requirements, and individual applications.

**Talent Recruitment Management**

Use Dynamic Assessments to evaluate job applicants, including conducting one-on-one interviews and panel assessments, and to process vetting requirements such as background checks, polygraphs, and drug tests. To use Dynamic Assessments to evaluate applicants, relate them to the Application Form Evaluation object. To use Dynamic Assessments to process vetting requirements, relate them to the Vetting Procedure Evaluation object.

To set up Dynamic Assessments, first create the Industries Assessment permission set and complete the general prerequisites, including assigning permissions. Then, create categories for similar types of assessment questions and create the actual questions for your assessment scenario. Next, add the questions to an omni assessment task, and create an Omniscript form from the task. Create an Omniscript guided flow from the form to add conditional logic for the questions. After the questions are sequenced in omni assessment tasks with conditional logic, add the tasks to an action plan template to create a checklist of tasks for repeatable types of assessments.

To conduct a Dynamic Assessment, create an action plan for a specific record, such as a business license application, based on the action plan template. Inspectors, caseworkers, compliance officers, and other staff members complete the tasks and ask the questions during an onsite or virtual inspection, investigation, or evaluation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note You can’t export and deploy dynamic assessments from one org to another, including migrating from sandbox to production environments.

- **[Dynamic Assessments Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_dynamic_assessments_prerequisites.htm&release=264.0.0&type=5)**  
    To set up Dynamic Assessments, start by completing the prerequisites.
- **[Create Dynamic Assessment Questions](https://help.salesforce.com/s/articleView?id=ind.psc_create_assessment_questions.htm&release=264.0.0&type=5)**  
    Create categories for logical groups of questions so that the questions are easy to find and use. Then create the actual questions for the assessment. If you’re setting up Dynamic Assessments for inspections, grantmaking, or investigative case management, relate the questions to regulatory codes and violation types.
- **[Configure a Compliance Status to Automatically Create a Violation](https://help.salesforce.com/s/articleView?id=ind.psc_assessment_question_response_compliance_status.htm&release=264.0.0&type=5)**  
    If you’re using Dynamic Assessments to determine regulatory compliance, configure the Fail picklist value on the Compliance Status field to automatically create a regulatory code violation record.
- **[Prepare the Omni Assessment Task](https://help.salesforce.com/s/articleView?id=ind.psc_create_omni_assessment_task.htm&release=264.0.0&type=5)**  
    Create an omni assessment task that includes your assessment questions. Then, build an Omniscript from the task and add conditional logic to sequence the questions.
- **[Create an Action Plan Template for a Dynamic Assessment](https://help.salesforce.com/s/articleView?id=ind.psc_action_plan_template_dynamic_assessments.htm&release=264.0.0&type=5)**  
    Add omni assessment tasks to an action plan template for standard types of inspections, investigations, and evaluations.
- **[Create an Action Plan for a Dynamic Assessment](https://help.salesforce.com/s/articleView?id=ind.psc_action_plan_dynamic_assessment.htm&release=264.0.0&type=5)**  
    Create an action plan from an action plan template that includes omni assessment tasks for a specific business license application, care plan, visit, or other record.
- **[Dynamic Assessments Migration](https://help.salesforce.com/s/articleView?id=ind.psc_dynamic_assessments_migration.htm&release=264.0.0&type=5)**  
    Use Metadata APIs to migrate your Dynamic Assessments from sandbox to production, or from one org to another. Reduce manual effort and avoid the need to recreate the Dynamic Assessment setup in each org.

#### See Also

- [Visits, Inspections, and Dynamic Assessments Data Model](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/psc_data_model_visits_inspections_dynamic_assessments.htm)
- [Public Complaint Data Model](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/psc_data_model_public_complaint.htm)
- [Discovery Framework and Assessments](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_setup_and_configure_discovery_framework.htm&type=5&language=en_US)
- [Program and Case Management](https://help.salesforce.com/s/articleView?id=sf.sf.prog_case_mgmt.htm&language=en_US)