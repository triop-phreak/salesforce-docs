---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cf03aafd9f52993049c586306e4db1e0f644f81260c4d307bdc7689fd20f1ed
title: Get to Know the Industry Common Layer in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_public_sector_solutions_industry_common_layer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_public_sector_solutions_industry_common_layer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a48f4129b37ec0392ba320ca4d64efe7d3563975cea5ddfcb0ee4d8779de7299
description: Gain an understanding of the components that Public Sector uses to streamline and automate common program functions at public sector agencies.
products:
  - Public Sector
release: "264"
---
# Get to Know the Industry Common Layer in Public Sector

Gain an understanding of the components that Public Sector uses to streamline and automate common program functions at public sector agencies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

The industry common layer in the Public Sector architecture provides tools and components to automate many of the processes that underlie service delivery. Before you implement Public Sector, make sure that you understand what these components are and what they do. That way, you can build on a solid foundation that meets your immediate goals and allows you to easily scale to include new ones. For example, start with automating the processing of licensing and permitting applications, and later add support for the digital delivery of programs and benefits.

Most public sector agencies generally share a common workflow: intake, assessment, delivery, and monitoring. While the details of each phase of the workflow differ depending on each agency’s mission, the components in the common layer streamline processes for all agencies and departments, in every phase.

![The public sector workflow phases include, from left to right, Intake, Assessment, Delivery, and Monitoring](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_WorkflowPhases.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note Remember, we're exploring only the industry common layer here. Public Sector provides a wealth of other features that support constituent-centric service delivery, including business process automation, tailored data models, and the deep and rich extensibility and customizability of the Salesforce platform itself.

## Intake

![The public sector workflow phases, with a callout on Intake](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_WorkflowIntake.png)

Intake is all about receiving and processing applications and their supporting documentation. Omnistudio is critical in this phase of the public sector workflow. Use Omniscripts to create application and intake forms that constituents experience as dynamic, guided flows on your Experience Cloud site. Public Sector provides several templates to get you started, including for license applications, referral intake, and documenting public complaints. Customize the templates or create your own Omniscripts that use Omnistudio Data Mappers to make applications and intake forms easier for constituents to complete. For example, use an Omnistudio Data Mapper to populate application fields with relevant data, such as a constituent's address and contact details.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note You can include any Omniscript flow or Omnistudio component in a Lightning web component on your portal. For example, include a Flexcard that shows constituent details and lets them start an Omniscript flow to update their personal information.

After applications and intake forms are submitted, use industry common layer components to automate review and approval processes. Here are some examples.

- Document Checklist Items route submitted documents to appropriate reviewers for approval.
- Intelligent Document Automation routes scanned documents to the appropriate queue for review and approval.
- Action Launcher lets you quickly start a referral or complaint intake, or start another common task.
- Action Plans track the steps of the review and approval process and help users stay on top of to-do items.
- Record Alerts notify reviewers when an application needs action.
- Business Rules Engine determines policy decisions and program eligibility and calculates benefit amounts.
- Decision Explainer gives reviewers insight into policy decisions and eligibility determinations.
- A Data Mapper and the Omniscript PDF Action attach completed forms to application records as PDF files.

## Assessment

![The public secctor workflow phases, with a callout on Assessment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_WorkflowAssessment.png)

Approvals and eligibility determinations often involve more than routing and reviewing documents. Licenses and permits often require onsite inspections, while program and benefit determinations require offline or virtual assessments. To help you determine constituent eligibility for programs and services, Public Sector offers dynamic assessments, which are based on Discovery Framework. Discovery Framework is a data model of objects that let you collect data through Omniscript forms and validate whether the data complies with your policies.

But Discovery Framework is just the beginning. To help you assess constituent eligibility for programs, benefits, and other services, use these industry common layer features.

- Action Plans define assessment tasks.
- Omnistudio Integration Procedures map and store data from assessment responses to Salesforce objects.
- Action Launcher lets you quickly email a constituent with a follow-up or clarifying question, log a call, or start another common task.
- Party Relationship Groups let you make support determinations for households and other groups of constituents, not just individuals.
- Life Events show at a glance the significant events in a constituent's life.
- Actionable Relationship Center (ARC) shows relationships among constituents on an interactive graph.
- Timeline shows a chronological view of a constituent's interactions with your agencies.
- Identity Verification ensures that you're communicating with the intended constituent or their authorized representative before you share private or sensitive information.
- Interaction Summaries let you record detailed notes of meetings and conversations.

## Delivery

![The public sector workflow phases, with a callout on Delivery](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_WorkflowDelivery.png)

Business process automation in Public Sector streamlines when and how you notify constituents about approvals (and rejections). Still, many components in the industry common layer are relevant to the delivery of services to constituents. Here are some examples.

- Decision Explainer shares the reasoning for policy decisions and eligibility determinations with constituents.
- Omnistudio Document Generation lets you quickly, accurately, and consistently create documents such as official correspondence, certificates, grant award letters, contracts, and inspection reports.
- Omniscript flows allow constituents to appeal determinations.

## Monitoring

![The public sector workflow phases, with a callout on Monitoring](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_WorkflowMonitoring.png)

Delivering service isn't a one-and-done affair. Caseworkers and case managers must continually engage with constituents to field questions and check on their progress. And constituents must reapply and recertify for licenses, permits, grants, and benefits, as well as notify agencies of changes to their circumstances that affect program eligibility.

For all of these tasks, use these industry common layer features.

- The account Lightning record page for service representatives includes the Timeline, Action Launcher, Record Alerts, and Interaction Summaries components so that users can stay on top of relevant information and tasks in one place.
- Identity Verification and Audit Trail ensure you're always communicating with the intended constituent, and show a list of engagement records.
- Service Process Studio creates complex processes that automate responses to service requests from constituents.
- Intelligent Document Automation tracks and archives documents shared with constituents.
- Decision Explainer preserves decision logs and audit application data.
- Omniscript flows allow constituents to renew, recertify, and start the whole cycle over again.

## Which Component Should I Use?

The components in the industry common layer in Public Sector are also used in other Salesforce Industries clouds. To learn more about the components and how to set them up, use the links in this table. Keep in mind that detailed documentation for some of these components is provided in other parts of Salesforce Help.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69523e273">&nbsp;</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69523e275">
              <p style="margin-bottom:0;">Intake</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69523e281">
              <p style="margin-bottom:0;">Assessment</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69523e287">
              <p style="margin-bottom:0;">Delivery</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69523e293">
              <p style="margin-bottom:0;">Monitoring</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e273 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.psc_configure_use_action_launcher.htm&amp;release=264.0.0&amp;type=5" title="Give users easy access to the screen flows, Omniscripts, and quick actions that they use the most in one convenient component.">Action Launcher</a>
              </p>
            </td>

            <td data-label="Intake" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e275 ">Yes</td>

            <td data-label="Assessment" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e281 ">Yes</td>

            <td data-label="Delivery" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e287 ">No</td>

            <td data-label="Monitoring" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e293 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e273 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.psc_configure_use_action_plans.htm&amp;release=264.0.0&amp;type=5" title="Create plans to complete tasks that are required for business processes, such as application reviews and approvals.">Action Plans</a>
            </td>

            <td data-label="Intake" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e275 ">Yes</td>

            <td data-label="Assessment" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e281 ">Yes</td>

            <td data-label="Delivery" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e287 ">No</td>

            <td data-label="Monitoring" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e293 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e273 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.psc_admin_constituent_relationships.htm&amp;release=264.0.0&amp;type=5" title="Understand the relationships among constituents by viewing them in interactive graphs with the Actionable Relationship Center in Public Sector.">Actionable Relationship
                Center</a>
            </td>

            <td data-label="Intake" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e275 ">No</td>

            <td data-label="Assessment" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e281 ">Yes</td>

            <td data-label="Delivery" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e287 ">No</td>

            <td data-label="Monitoring" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e293 ">No</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e273 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.psc_configure_use_audit_trail.htm&amp;release=264.0.0&amp;type=5" title="Detect potential fraud and prevent identity theft by monitoring and analyzing constituent identity verification records in Public Sector Solutions.">Audit Trail</a>
            </td>

            <td data-label="Intake" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e275 ">Yes</td>

            <td data-label="Assessment" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e281 ">No</td>

            <td data-label="Delivery" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e287 ">No</td>

            <td data-label="Monitoring" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e293 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e273 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.psc_set_up_business_rules_engine.htm&amp;release=264.0.0&amp;type=5" title="Automate policy decisions and calculations with Business Rules Engine.">Business Rules
                Engine</a>
            </td>

            <td data-label="Intake" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e275 ">Yes</td>

            <td data-label="Assessment" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e281 ">No</td>

            <td data-label="Delivery" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e287 ">Yes</td>

            <td data-label="Monitoring" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e293 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e273 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.psc_set_up_decision_explainer.htm&amp;release=264.0.0&amp;type=5" title="Use Decision Explainer to provide transparency into business rule calculations.">Decision Explainer</a>
            </td>

            <td data-label="Intake" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e275 ">Yes</td>

            <td data-label="Assessment" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e281 ">No</td>

            <td data-label="Delivery" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e287 ">Yes</td>

            <td data-label="Monitoring" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e293 ">No</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e273 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.concept_decision_table.htm&amp;type=5&amp;language=en_US" target="_blank">Decision
                Tables</a>
            </td>

            <td data-label="Intake" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e275 ">Yes</td>

            <td data-label="Assessment" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e281 ">No</td>

            <td data-label="Delivery" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e287 ">Yes</td>

            <td data-label="Monitoring" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e293 ">No</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e273 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.psc_configure_use_discovery_framework.htm&amp;release=264.0.0&amp;type=5" title="Collect data from constituents and applicants by using Omniscript forms that support conditional logic. Conduct complex evaluations related to regulatory compliance, program and benefit management, grantmaking, investigative case management, and talent recruitment.">Discovery
                Framework</a>
            </td>

            <td data-label="Intake" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e275 ">No</td>

            <td data-label="Assessment" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e281 ">Yes</td>

            <td data-label="Delivery" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e287 ">No</td>

            <td data-label="Monitoring" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e293 ">No</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e273 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.psc_set_up_document_tracking_approvals.htm&amp;release=264.0.0&amp;type=5" title="Turn on document checklists, assign permissions, customize page layouts, and configure document types to store data extracted from documents submitted by constituents.">Document Checklist
                Items</a>
            </td>

            <td data-label="Intake" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e275 ">Yes</td>

            <td data-label="Assessment" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e281 ">Yes</td>

            <td data-label="Delivery" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e287 ">No</td>

            <td data-label="Monitoring" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e293 ">No</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e273 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.psc_configure_use_identity_verification.htm&amp;release=264.0.0&amp;type=5" title="Use a flow to verify a constituent's identity before sharing private information over the phone or through another engagement channel.">Identity
                Verification</a>
            </td>

            <td data-label="Intake" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e275 ">Yes</td>

            <td data-label="Assessment" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e281 ">Yes</td>

            <td data-label="Delivery" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e287 ">Yes</td>

            <td data-label="Monitoring" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e293 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e273 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.psc_intelligent_document_automation.htm&amp;release=264.0.0&amp;type=5" title="Simplify and centralize document management processes and reduce manual data entry.">Intelligent Document
                Automation</a>
            </td>

            <td data-label="Intake" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e275 ">Yes</td>

            <td data-label="Assessment" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e281 ">No</td>

            <td data-label="Delivery" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e287 ">No</td>

            <td data-label="Monitoring" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e293 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e273 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.psc_interaction_summaries.htm&amp;release=264.0.0&amp;type=5" title="Enable interaction summaries and enhanced notes interface. Add the Interaction Summaries component to the Lightning record page of relevant objects, such as Case. Then, give users access to interaction summaries, enable interest tags, and configure field-level security on the Interaction Notes Published field so that users can publish the notes.">Interaction Summaries</a>
            </td>

            <td data-label="Intake" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e275 ">No</td>

            <td data-label="Assessment" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e281 ">Yes</td>

            <td data-label="Delivery" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e287 ">No</td>

            <td data-label="Monitoring" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e293 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e273 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.psc_admin_life_events.htm&amp;release=264.0.0&amp;type=5" title="Understand constituents’ personal history by capturing significant events and milestones in their lives with the Life Events or Business Milestones component in Public Sector.">Life Events</a>
            </td>

            <td data-label="Intake" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e275 ">No</td>

            <td data-label="Assessment" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e281 ">Yes</td>

            <td data-label="Delivery" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e287 ">No</td>

            <td data-label="Monitoring" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e293 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e273 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_setupandmaintain_psc.htm&amp;release=264.0.0&amp;type=5" title="Use Omnistudio in Public Sector to create guided interactions and rich user experiences without code.">Omnistudio</a>
            </td>

            <td data-label="Intake" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e275 ">Yes</td>

            <td data-label="Assessment" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e281 ">Yes</td>

            <td data-label="Delivery" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e287 ">Yes</td>

            <td data-label="Monitoring" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e293 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e273 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.psc_omnistudio_document_generation.htm&amp;release=264.0.0&amp;type=5" title="Create reports, certificates, letters, and other official documents for constituents from Omnistudio templates.">Omnistudio Document
                Generation</a>
            </td>

            <td data-label="Intake" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e275 ">No</td>

            <td data-label="Assessment" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e281 ">Yes</td>

            <td data-label="Delivery" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e287 ">Yes</td>

            <td data-label="Monitoring" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e293 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e273 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.psc_configure_use_record_alerts.htm&amp;release=264.0.0&amp;type=5" title="Don't keep constituents waiting. Get notified that you need to act on a record to process an application or address a constituent concern.">Record Alerts</a>
            </td>

            <td data-label="Intake" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e275 ">Yes</td>

            <td data-label="Assessment" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e281 ">No</td>

            <td data-label="Delivery" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e287 ">No</td>

            <td data-label="Monitoring" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e293 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e273 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.psc_configure_use_service_process_studio.htm&amp;release=264.0.0&amp;type=5" title="Create robust start-to-finish processes to automate agencies' responses to service requests from constituents, from intake to resolution.">Service Process
                Studio</a>
            </td>

            <td data-label="Intake" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e275 ">No</td>

            <td data-label="Assessment" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e281 ">No</td>

            <td data-label="Delivery" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e287 ">No</td>

            <td data-label="Monitoring" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e293 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e273 ">
              <a href="https://help.salesforce.com/s/articleView?id=ind.psc_admin_timelines.htm&amp;release=264.0.0&amp;type=5" title="Give caseworkers and other users a chronological view of a constituent's interactions with your agencies. With a timeline, caseworkers can see all past interactions, cases, complaints, referrals, and care plans with a constituent. Visualize the information chronologically, and click any event to see more information and related details.">Timeline</a>
            </td>

            <td data-label="Intake" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e275 ">No</td>

            <td data-label="Assessment" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e281 ">Yes</td>

            <td data-label="Delivery" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e287 ">No</td>

            <td data-label="Monitoring" class="slds-cell-wrap" style="vertical-align:top;" headers="d69523e293 ">Yes</td>

          </tr>
        </tbody>
      </table>