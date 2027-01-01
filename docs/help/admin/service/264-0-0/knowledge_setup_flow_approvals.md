---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f5b09ad65f961813a157719315098cb1f2fc3ec2a7501976abe5b5b4ea5cc82
title: Flow Approvals for Lightning Knowledge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_setup_flow_approvals.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_setup_flow_approvals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43603cd279b972362892494a2720a639f0fb25f65f20e25baf5629e6f121f4e4
description: Add and manage more complex, multi-stage approval processes to your knowledge base. Use Flow Orchestrator approval processes for easier customization, flexibility, and reporting on article approvals.
products:
  - Service Cloud
release: "264"
---
# Flow Approvals for Lightning Knowledge

Add and manage more complex, multi-stage approval processes to your knowledge base. Use Flow Orchestrator approval processes for easier customization, flexibility, and reporting on article approvals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d166601e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d166601e56 ">To view Knowledge Settings in Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166601e56 ">Knowledge User license</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d166601e56 ">To open, edit, or create an autolaunched approval orchestration in Flow
              Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166601e56 ">Manage Flow, Run Flow, and “Read” access to the Approval Submission
              object</td>

          </tr>
        </tbody>
      </table>

An approval process automates how records are approved in Salesforce. An approval process specifies each step of approval, including from whom to request approval.

Typically, an approval process for Knowledge articles includes specifying who reviews a new or updated article before it’s published. Unlike traditional Salesforce approval processes, with Flow Builder and orchestrations, you can create complex business logic processes that work with many users and systems. For example, you can create article approval processes that fetch a variety of data from user or article records. Based on that data, you decide what happens next or who approves the article.

When an orchestration runs an interactive step, the designated user receives an email with a link to their assigned action. The assigned user clicks the link to go to the record where they complete their action in the Work Guide.

Admins add the Flow Orchestration Work Guide and Approval Trace Lightning App Builder components to Knowledge page layouts. This makes it easy for approvers to keep track of where articles are in an approval process. Approvers can also use the Approvals app on the App Picker to review their work items or history. Additionally, they can create and run Lightning reports to see which approvals are in progress, how long it takes for approvals to be completed, and who is approving the most articles.

Depending on your business needs, there are many ways in which you can use Flow Builder and orchestrations to create article approval processes. But generally, you:

- [Build an Orchestration](https://help.salesforce.com/s/articleView?id=platform.orchestrator_build.htm&language=en_US&type=5): Use Flow Orchestration to build sophisticated business processes by combining and coordinating flows.
- [Use Decision Elements in an Orchestration](https://help.salesforce.com/s/articleView?id=platform.orchestrator_build_logic_conditions.htm&language=en_US&type=5): Control when an orchestration takes a specific decision outcome.
- [Define Requirements for Stages and Steps in an Orchestration](https://help.salesforce.com/s/articleView?id=platform.orchestrator_build_requirements.htm&language=en_US&type=5): Use requirements to resume an orchestration when a record changes. Define up to three requirements to determine when a step is ready to start or when to mark an interactive step or stage complete.
- [Assign an Interactive Step in an Orchestration](https://help.salesforce.com/s/articleView?id=platform.orchestrator_build_assign_interactive_step.htm&language=en_US&type=5): When you create an interactive step, you assign it to a user, group, or queue. A user can be an internal user. Groups or queues can include internal users. You can also assign an interactive step to a resource that contains a username, group API name, or queue API name when the orchestration runs. When the active screen flow associated with the interactive step runs, an assigned user completes the flow on the related context record.

After you build an orchestration, activate it, and then test it to make sure that it’s working as you expect.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important For an active approval orchestration to work with Knowledge, you must select it in Knowledge Settings’s approval settings in Setup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Users can't submit an orchestration flow on a locked record because the Flow API doesn't allow it.

- **[Sample Flow Approval Process for Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_flow_approvals_example.htm&release=264.0.0&type=5)**  
    To help you get started creating your own Flow approval process for articles, here’s an example.

#### See Also

- [_Salesforce Help_: Automate Complex Processes with Orchestrations](https://help.salesforce.com/s/articleView?id=platform.orchestrator_flow_orchestrator.htm&type=5&language=en_US)
- [_Salesforce Help_: Flow Builder for Flow Orchestration](https://help.salesforce.com/s/articleView?id=platform.orchestrator_flow_builder.htm&type=5&language=en_US)
- [_Salesforce Help_: Testing Your Flow](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_testing.htm&type=5&language=en_US)