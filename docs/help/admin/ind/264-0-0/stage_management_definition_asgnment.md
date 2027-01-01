---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c079e9fc1192449574d49ba748047b1a4d18e812577827f745b34438bce438f2
title: Configure Flexible Stage Progressions using Stage Definition Assignment and Stage Assignment Rule Criteria
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/stage_management_definition_asgnment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.stage_management_definition_asgnment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44d5a3a1e69b026ccef5dc3e9066bf2e5bf0bddbd94b6fa5ccbd0b461a802cb6
description: Assign different stage definitions to the same object and record type based on rule-based conditions by using stage definition assignments. Customize stages dynamically, tailored to each record’s context. Instead of applying a static set of stages to all records of an object, configure multiple stage journeys and automatically apply the most relevant one using stage assignment criteria.
products:
  - Manufacturing
release: "264"
---
# Configure Flexible Stage Progressions using Stage Definition Assignment and Stage Assignment Rule Criteria

Assign different stage definitions to the same object and record type based on rule-based conditions by using stage definition assignments. Customize stages dynamically, tailored to each record’s context. Instead of applying a static set of stages to all records of an object, configure multiple stage journeys and automatically apply the most relevant one using stage assignment criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Insurance Cloud, Life Sciences Cloud, and Manufacturing Cloud. <a href="https://help.salesforce.com/s/articleView?id=ind.stage_management_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

Benefits of using Stage Definition Assignments

- Apply different stage definitions to records of the same object such as job applications, service requests, project tasks, or any custom object with a defined lifecycle.
- Dynamically assign stages based on field values, record type, or any custom logic. Simplify and scale your stage configurations without duplicating objects, record types, or layouts.
- Align lifecycle tracking more closely with your business processes, user roles, or categories of work.

To know more about the key concepts such as stage definition assignment and stage assignment rule criteria, see [Stage Management Basics](https://help.salesforce.com/s/articleView?id=ind.stage_management_basics.htm&release=264.0.0&type=5 "Use Stage Management to automate and manage business process stages and gain control over the record stage progress.").

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-stage_management-264-0-0-production-enus/30eec83e-5611-40a9-8b0c-95c8c4571d78/images/icon_example.png)

Example

Here is an example of how you can configure flexible stage progressions using stage definition assignment and stage assignment rule criteria:

Consider the scenario where you want job applicants to follow different hiring journeys based on the type of role they apply for. Technical roles include more evaluation steps, while non-technical roles follow a simpler process. Use stage definition assignments to automatically assign the appropriate stage definition based on the role type.

Create two stage definitions, one for technical hiring and one for non-technical hiring. The technical hiring stage definition includes stages such as coding tests and technical interviews. The non-technical hiring stage definition includes fewer stages. Create a stage definition assignment for the job application object and set the non-technical hiring definition as the default. Add a stage assignment rule criteria that assigns the technical hiring definition when the role type field equals technical.

When a job application record gets created or updated, stage management evaluates the record against the rule criteria. If the condition matches, the technical hiring stage definition is applied. Else, the default non-technical hiring definition is applied. Each applicant moves through the correct hiring process without manual intervention or the need for multiple record types.

- **[Create a Stage Definition Assignment](https://help.salesforce.com/s/articleView?id=ind.stage_management_create_defntn_asgnment.htm&release=264.0.0&type=5)**  
    Use stage definition assignments to dynamically apply different stage journeys to records of the same object and record type. Customize stage progressions based on field values in the record.
- **[Create Stage Assignment Rule Criteria](https://help.salesforce.com/s/articleView?id=ind.stage_management_create_asgnmnt_criteria.htm&release=264.0.0&type=5)**  
    Use stage assignment rule criteria to dynamically apply different stage definitions to records of the same object and record type. Define conditional logic to match records based on field values, and apply a more relevant stage journey without duplicating objects, record types, or page layouts.