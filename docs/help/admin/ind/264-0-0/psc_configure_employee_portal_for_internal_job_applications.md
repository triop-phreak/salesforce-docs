---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb28bd640e844dd220cb6170c453c46c399c8377d708cc2dadc3310b59485173
title: Configure the Employee Portal for Internal Job Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_configure_employee_portal_for_internal_job_applications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_configure_employee_portal_for_internal_job_applications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bba036862bf652bbbc3cb72ead8431c6530e080aeb984b88c31594b1a5b65cc
description: Set up the Employee Experience portal so internal employees can search for jobs and apply, and so hiring managers can review applications and update application stages.
products:
  - Public Sector
release: "264"
---
# Configure the Employee Portal for Internal Job Applications

Set up the Employee Experience portal so internal employees can search for jobs and apply, and so hiring managers can review applications and update application stages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Before you configure the Employee Portal:

- Public Sector is enabled in your org.
- Your org has the Employee Experience for Public Sector add-on license.
- Internal employee candidates have the Salesforce Platform add-on assigned.

1. From Setup, in **Experience Cloud**, enable the **Employee Portal** template.
    
    See [Create an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_create_a_new_template.htm&language=en_US).
2. Assign the required permission sets to employees who apply for jobs through the portal and to hiring managers who review applications.
    
    1. Einstein for Service Innovations
    2. Prompt Template User
    3. Agentforce for Public Sector for Employee Community
    
    For the permission set licenses required for Public Sector features, see [View and Assign Permission Set Licenses in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_assign_permset_licenses.htm&release=264.0.0&type=5 "Understand permission set licenses in Public Sector and how to assign them to users.").
3. Configure the job search component to support filtering by grade, pay band, occupation, and location.
4. For each job type, create an action plan template that defines the application form sections and questions.
    
    1. Use the Form Framework to configure application sections.
    2. Define the required document types so applicants upload a resume and any supporting materials.
    
    See [Action Plans for Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_action_plans.htm&language=en_US).
5. Associate the action plan template with the relevant recruitment requisition record.
6. (Optional) Enable the Einstein Summary component on the hiring manager application review page. The component uses the `Summarize Application Form` prompt template.
7. (Optional) Activate the Job Recommendation agent on the Employee Experience portal.
    
    See [Job Recommendation with Agentforce](https://help.salesforce.com/s/articleView?id=ind.psc_job_recommendation_with_agentforce.htm&language=en_US).

#### See Also

- [Talent Recruitment Management](https://help.salesforce.com/s/articleView?id=ind.psc_talent_recruitment_management.htm&language=en_US)