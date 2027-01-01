---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80d768a06f711ab51f2820dc7eea66fd252272808e5943bfdf1b46119b4bce3d
title: Considerations for Working with Stage Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/stage_management_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.stage_management_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 826855f05a394dbe96edf445bef5b836d318ad0913085d1cdcde6e5539f3f412
description: Stage Management has limits on conditions and transition plans, along with other limitations to consider when you set up stages and steps.
products:
  - Manufacturing
release: "264"
---
# Considerations for Working with Stage Management

Stage Management has limits on conditions and transition plans, along with other limitations to consider when you set up stages and steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Insurance Cloud, Life Sciences Cloud, and Manufacturing Cloud. <a href="https://help.salesforce.com/s/articleView?id=ind.stage_management_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

Consider these points when you work with Stage Management.

- Set up the picklist values for the reference object to configure stages and record types to suit your business process.
- Stage Management doesn’t support Autolaunched Flow with pause elements.
- Stage transition: You can add up to 5 conditions for each set of criteria. To increase this limit up to a maximum of 20, contact Salesforce Customer Support or your Account Executive.
- Step execution: You can add up to 5 conditions. You can't increase this limit.
- Stage definition assignment: You can add up to 5 conditions for each rule. You can't increase this limit.
- The Enterprise Edition orgs have a limit of 100,000 stage transition plans per month, while the Unlimited Edition orgs have a limit of one million transition plans per month. When transition plans are defined at both the stage transition and target stage levels, stage management runs a joint transition plan. For higher usage of the transition plan, contact your account manager.
- Each record type of a reference object can have only one active definition.
- The generation and execution of the transition plan occur asynchronously and depend on resource availability.
- When defining a stage transition, add criteria and conditions to evaluate whether field values are null. Evaluation behavior differs based on the criteria level.
    - Parent Criteria: Null operators aren't available in the Formula Builder. Numeric null values are treated as 0. Comparison operators (>, >=, <, <=) evaluate a null field as 0.
    - Child Criteria: SQL evaluates existing child records. Null values aren't treated as 0. If no child records exist, the criteria evaluate to True.
- Stage Management supports these objects: Application Form, Application Form Evaluation, Application Form Product, Applicant, Party Profile, Research Study Candidate, Care Program Enrollee, Claim, Dispute Item, Care Program Site, Care Program, Research Study, Collection Plan, Work Order, Work Order Line Item, Information Verification, Budget, Budget Allocation, Funding Award, Funding Award Amendment, Funding Award Requirement, Funding Disbursement, Funding Opportunity, Gift Commitment, Volunteer Initiative, Job Position Assignment, Job Position Shift, Application Decision, Application Review, Program Enrollment, Individual Application, Party Financial Asset, Intake Form Section, Job Position, Position, Referral, Case, Opportunity, Quote, Sample Request, Product Requirement Specification, Purchase Order, Goods Received Note, Purchase Order Item, Goods Received Note Item, Incident, Problem, Change Request, Release, Risk, Risk Evaluation, Compliance Evidence Request, Compliance Issue, Service Request, Appraisal, Appraisal Item, Fleet, and Vehicle.
- For a Screen Flow step, the parent task and the fulfillment step close automatically when the user clicks **Finish** in the window.
- An Omniscript step doesn't close automatically. To close the step and let the stage transition plan proceed, either close the underlying task or add a step in the Omniscript that sets the status of the fulfillment step to closed.
- Stage Management doesn't support Service Type integrations.
- You can assign manual tasks only to users or queues; you can't assign manual tasks to groups.
- The Stage Management managed package isn’t supported for ISVs.
- When you define the conditions for a parent object, you can access all its lookup fields. For standard lookup fields, you can select related fields. For example, for the Application Form parent object, select related fields such as ApplicationForm.Account.AccountSource. However, polymorphic fields only support field IDs. For example, for the Owner polymorphic field, you can select only field IDs such as ApplicationForm.OwnerId.
- For objects with a self-lookup field, set conditions to make sure that the evaluation is accurate. The self-lookup field acts as a reference to the parent object criteria. If the self-lookup field isn't set, the condition evaluates to false. In the child object criteria, the self-lookup field identifies all child objects whose IDs match the parent object IDs. For example, to close a case only if all related child cases are closed, set the lookup field for the case child object to ParentId, and set the condition to Stage=Closed.
- Assign a queue to both the Task and Fulfillment steps. If a queue is assigned to only the Task or Fulfillment step, the tasks won't be executed.
- To assign manual tasks to a queue, add Task to the queue's Supported Objects. If the queue doesn't support Task, the step fails and no task is created.
- Assigning a stage definition to a record with stage assignments associates the stage definition with the record. The stage definition will be used for all future stage transitions and won’t change, even if the record is updated.
- Define manual sharing or custom Apex sharing logic for fulfillment steps and orchestration plans according to your business needs for community users.
- Run Now is available only for steps in future stages. A stage is a future stage when the stage definition has a path of transitions from the record’s current stage to that stage, even through other stages. For example, if a record is in Rejected, Rejected transitions to Initiated, and Initiated transitions to Document Validation, you can run steps in Initiated and Document Validation. Steps in the current stage and in stages outside the path don’t show Run Now.
- Run Now is available only for top-level steps, which are steps that don't depend on another step. A step that depends on another step doesn't show Run Now.
- You can run the same step more than once with Run Now. There’s no limit on how many times you can run a step while its stage is in the future.
- Run Now availability is based on the stage definition as of the last time the record page loaded. To see changes made to the stage definition, refresh the page.