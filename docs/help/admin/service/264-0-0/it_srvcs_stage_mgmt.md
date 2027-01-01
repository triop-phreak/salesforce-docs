---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf0e588d02f4dcae54ab6d6208dadb6ef8a766e1ef34e662c3f726e9058e26c0
title: Stage Management for IT Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_stage_mgmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_stage_mgmt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f178fd612d22db503017b1af6eae632a72d85be6519eca348f03efe787cebf4
description: Experience enhanced control with IT Service's stage management and guided transitions, orchestrating a clear journey for incidents, problems, change requests, and releases. You can define the stages and steps or tasks for each record, capturing the unique nuances of every process. This ensures that every incident, problem, change, and release follows a standardized workflow from start to finish.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Stage Management for IT Service

Experience enhanced control with IT Service's stage management and guided transitions, orchestrating a clear journey for incidents, problems, change requests, and releases. You can define the stages and steps or tasks for each record, capturing the unique nuances of every process. This ensures that every incident, problem, change, and release follows a standardized workflow from start to finish.

To learn more about predefined stage definitions for Change Request, see [Stage Management for Change Requests in IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_chng_mgmt_stage_mgmt.htm&release=264.0.0&type=5 "Define and manage stages, transitions, and tasks for change requests to standardize change processes and improve execution.").

## Example

John, the system administrator, wants to create a stage definition for an incident record.

- First, he must ensure that Stage Management is enabled in his org.
    
    ![stage management enable](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/it_service/images/it_srvcs_stage_mgmt.png)
- John clicks New to create a stage definition. He then selects Incident as the record type and enters the required details. He then chooses status as the basis of the stage.
- John can now add step definitions for each stage of the incident lifecycle. For example, for the initial Setup stage, he can define the necessary tasks. He then uses stage transition to configure stage movement from one stage to another. For example, to configure the stage management for the incident, he defines the stage transition to move from the in progress to resolved only when the change team has pushed the short term fix.
    
    ![step definitions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/it_service/images/it_srvcs_stage_mgmt_defntns.png)
- Once all the step definitions are complete, he can publish the stage definition to make it active for all incident records.

He can now assign different stage definitions to the same object and record type based on rule-based conditions by using stage definition assignments. For example, Incident of category Hardware has a different lifecycle and record steps from the incidents of category Application. Using Stage Definition Assignment, he can customize stages dynamically, tailored to each record’s context. Instead of applying a static set of stages to all records of an object, he can configure multiple stage journeys and automatically apply the most relevant one using stage assignment criteria

To do this, he goes to Stage Definition Assignment. To create Stage Definition Assignment, see [Create a Stage Definition Assignment](https://help.salesforce.com/s/articleView?id=ind.stage_management_create_defntn_asgnment.htm&type=5&language=en_US).

He can then use stage assignment rule criteria to dynamically apply different stage definitions to records of the same object and record type. To create Stage Definition Criteria, see [Create Stage Assignment Rule Criteria](https://help.salesforce.com/s/articleView?id=ind.stage_management_create_asgnmnt_criteria.htm&type=5&language=en_US).