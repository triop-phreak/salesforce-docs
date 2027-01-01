---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f3cbfec84381acc8f930af7a0af506b9b763cb21b876e4fd26f7681f307e540
title: Inspections in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_concept_admin_inspection.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_concept_admin_inspection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a69d99e3759c7da3cad4e76004d2a263fc1054ac1e31d545c7af10322d4ffb57
description: Configure and use inspections to evaluate regulatory code compliance and record violations through onsite visits.
products:
  - Public Sector
release: "264"
---
# Inspections in Public Sector

Configure and use inspections to evaluate regulatory code compliance and record violations through onsite visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Use inspections to evaluate regulatory compliance, such as whether a business meets fire or heath and safety regulations. During an onsite visit, inspectors or compliance officers ask a fixed set of questions to verify that the site or business conforms to regulatory codes and required safety measures. Checklists and action plans guide them through assessment questions and tasks on their visit. Based on their observations, inspectors record violations and violation enforcement actions.

Inspections are best suited for straightforward compliance evaluations or assessments that use a list of questions that don’t need conditional logic or edits. For more complex evaluations, set up and use Dynamic Assessments. See [Dynamic Assessments in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_setup_use_dynamic_assessments.htm&release=264.0.0&type=5 "Design Dynamic Assessments that provide a responsive and streamlined way to capture information and provide your users with flexibility over onsite or virtual inspections, investigations, and evaluations."). While you can migrate Dynamic Assessments between orgs, you need to recreate the inspection setup manually in the target org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note

Scheduled Inspections shows the visit for an inspector when either of these is true:

- The inspector is selected in **Visitor** on the visit.
- The inspector is assigned on the **Visitors** related list and **Primary Resource** is selected.

This applies on the desktop and mobile apps. For steps, see [Create an Inspection Visit in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_user_concept_create_inspections.htm&release=264.0.0&type=5 "Create visits with associated action plan templates, and assign visits to an inspector.").

## Agentforce for Compliance Management

Use an Agentforce AI agent to automate post-visit administrative tasks, freeing compliance officers to focus on complex cases. The agent confirms and summarizes policy violations, identifies enforcement actions and fees, and emails summaries to business owners.

For more information, see [Compliance Management with Agentforce](https://help.salesforce.com/s/articleView?id=ind.psc_compliance_management_with_agentforce.htm&release=264.0.0&type=5 "Compliance officers can use an agent to automate post-visit administrative tasks, allowing them to focus on complex cases. The agent reviews policy documents to identify and summarize violations, suggests appropriate enforcement actions and penalty fees, and emails these details to business owners for their action.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:6.5420560747663545%">
          <col style="width:93.45794392523365%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:35px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Help resources. Icon."></span>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p>Dive deeper into Salesforce Help.</p>
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.psc_concept_admin_licensingandpermitting.htm&amp;release=264.0.0&amp;type=5" title="Configure regulatory authorities, business regulatory authorization types, training requirements, and fees to use to issue licenses and permits.">Licensing and Permitting</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.psc_user_task_manage_comlaints.htm&amp;release=264.0.0&amp;type=5" title="Review public complaints related to inspections and assessments, see their supporting documents, and schedule a visit to investigate the concern.">Manage
                    Complaints</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.psc_case_proceedings.htm&amp;release=264.0.0&amp;type=5" title="Get help to manage all aspects of your investigative process, from complaint filing and case creation, to investigations, results, and outcomes. Use the standard console app for investigative case management to streamline the investigative process. The predefined case record page, also called Casework Overview, offers a centralized hub for managing case critical data and for accessing case details.">Investigative Case
                    Management</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.psc_lpi_analytics_deploy_and_use.htm&amp;release=264.0.0&amp;type=5" title="Use CRM Analytics to gain intelligent insights that help licensing and permitting agencies improve departmental productivity and constituent satisfaction, and to gain insights into caseloads, case trends, community impact, and caseworker efficiency.">CRM Analytics
                    for Public Sector Solutions</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:35px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/resources-global/_corporate/images/learning_minimap/trailhead_minimap.png" alt="Traihead resources. Icon."></span>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p>Use Trailhead to build and test your skills.</p>
              <ul>
                <li><a href="https://trailhead.salesforce.com/content/learn/modules/licensing-permitting-and-inspections-data-model-in-public-sector-solutions" target="_blank">Licensing, Permitting, and Inspections Data
                    Model in Public Sector Solutions</a></li>

                <li><a href="https://trailhead.salesforce.com/content/learn/modules/licensing-permitting-and-inspections-with-public-sector-solutions" target="_blank">Licensing, Permitting, and Inspections with
                    Public Sector Solutions</a></li>

                <li><a href="https://trailhead.salesforce.com/content/learn/modules/streamline-inspections-with-public-sector-solutions" target="_blank">Inspections with Public Sector
                    Solutions</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:35px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/resources-global/_corporate/images/learning_minimap/architect_minimap.png" alt="Diagram resources. Icon."></span>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p>Explore system architecture and diagrams.</p>
              <ul>
                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.246.0.psc_api.meta/psc_api/psc_data_model_regulatory_area_fees_enforcement.htm" target="_blank">Regulatory Area, Fees, and Enforcement Data
                    Model</a></li>

                <li><a href="https://developer.salesforce.com/docs/atlas.en-us.246.0.psc_api.meta/psc_api/psc_data_model_visits_inspections_dynamic_assessments.htm" target="_blank">Visits, Inspections, and Dynamic Assessments
                    Data Model</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

- **[Inspections Setup](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_configureinspections.htm&release=264.0.0&type=5)**  
    Configure inspections for onsite visits to check for regulatory code compliance, record results, and create violations.
- **[Conduct Inspections in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_user_concept_inspection.htm&release=264.0.0&type=5)**  
    Conduct inspections by using the Inspection Management desktop or mobile app.
- **[Conduct a Dynamic Assessment for an Inspection](https://help.salesforce.com/s/articleView?id=ind.psc_complete_inspections_using_dynamic_assessments.htm&release=264.0.0&type=5)**  
    Complete accurate, consistent, and complex evaluations for regulatory inspections by using a Dynamic Assessment.
- **[Manage Complaints in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_user_task_manage_comlaints.htm&release=264.0.0&type=5)**  
    Review public complaints related to inspections and assessments, see their supporting documents, and schedule a visit to investigate the concern.