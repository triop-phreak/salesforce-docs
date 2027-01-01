---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d79fcf455a9ec030f03daca7ee0905469d7f3ea12d56f5dc7e6c74e68165bd1e
title: Investigative Case Management Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_investigative_case_management_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_investigative_case_management_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 548be72d5b67a2423f6c1440c4fa29c6904cd746e752a5690023670f236ab141
description: Explore how various personas can use Public Sector through the lifecycle of an investigative case to file a complaint, assess the complaint, create a case, investigate the case, manage evidence, initiate case proceedings, and finally record the resolution of the case.
products:
  - Public Sector
release: "264"
---
# Investigative Case Management Workflow

Explore how various personas can use Public Sector through the lifecycle of an investigative case to file a complaint, assess the complaint, create a case, investigate the case, manage evidence, initiate case proceedings, and finally record the resolution of the case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

![Investigative case management workflow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_icm_workflow.png)

1\. File a Complaint

Constituents or their representatives can directly file complaints from the Benefit Assistance site or through the agency’s complaint intake officer.

Work with the Salesforce admin to set up the complaint intake form on the Benefit Assistance Experience Cloud site. Configure the Omniscript guided flows to assist complaint intake officers to document constituent concerns.

See [Complaint Intake](https://help.salesforce.com/s/articleView?id=ind.psc_complaint_intake_judicial_investigative_cases.htm&type=5&language=en_US) and [Social Well-Being Concerns](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_flow_setup.htm&type=5&language=en_US).

2\. Assess the Complaint and Create a Case

Incident managers conduct a preliminary assessment of the complaints and create a case record for further investigation. A single case can involve multiple related complaints. If a relevant case exists, the incident manager can link the new complaint to it.

Work with the Salesforce admin to streamline and automate the assessment process by configuring Dynamic Assessments. Use Business Rules Engine to evaluate risks and determine the next steps based on the information gathered during the dynamic assessment. See [Dynamic Assessments for Complaint Cases](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents.htm&type=5&language=en_US), [Create a Case for a Complaint](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_create_case.htm&type=5&language=en_US), and [Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_business_rules_engine.htm&type=5&language=en_US).

3\. Investigate the Case and Manage Evidence

Investigators use Casework Overview to review and manage critical case data. Get a quick glimpse of all the case participants. Organize and track relationships among people, between cases and complaints, or cases and other related entities, such as case proceedings, evidence, or violations. Easily record the investigative findings. For example, add a witness as a case participant. Collect, maintain, and share evidence details, track the chain of custody, and link to relevant regulatory code violations.

Work with the Salesforce admin to set up Casework Overview. See [Investigative Case Management Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_investigative_case_management_prerequisites.htm&type=5&language=en_US).

Use Salesforce and Public Sector capabilities to perform other key activities, as listed in the table.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55649e124">Activity</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55649e126">Documentation Reference</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Activity" class="slds-cell-wrap" style="vertical-align:top;" headers="d55649e124 ">Review a snapshot of constituent details</td>
              <td data-label="Documentation Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d55649e126 ">
                <ul>
                  <li><a href="https://help.salesforce.com/s/articleView?id=ind.psc_admin_constituent_relationships.htm&amp;type=5&amp;language=en_US" target="_blank">Configure and View Graphical Representations of
                      Constituent Relationships</a></li>
                  <li><a href="https://help.salesforce.com/s/articleView?id=ind.psc_admin_life_events.htm&amp;type=5&amp;language=en_US" target="_blank">Life Events</a></li>
                  <li><a href="https://help.salesforce.com/s/articleView?id=ind.psc_admin_timelines.htm&amp;type=5&amp;language=en_US" target="_blank">Timeline</a></li>
                </ul>
              </td>
            </tr>
            <tr class="">
              <td data-label="Activity" class="slds-cell-wrap" style="vertical-align:top;" headers="d55649e124 ">Plan and conduct visits</td>
              <td data-label="Documentation Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d55649e126 "><a href="https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_configureinspections.htm&amp;type=5&amp;language=en_US" target="_blank">Inspections</a></td>
            </tr>
            <tr class="">
              <td data-label="Activity" class="slds-cell-wrap" style="vertical-align:top;" headers="d55649e124 ">Interview stakeholders</td>
              <td data-label="Documentation Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d55649e126 "><a href="https://help.salesforce.com/s/articleView?id=ind.psc_interaction_summaries_overview.htm&amp;type=5&amp;language=en_US" target="_blank">Interaction Summaries</a></td>
            </tr>
            <tr class="">
              <td data-label="Activity" class="slds-cell-wrap" style="vertical-align:top;" headers="d55649e124 ">Assess a case to identify any risks involved and the severity of violations</td>
              <td data-label="Documentation Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d55649e126 "><a href="https://help.salesforce.com/s/articleView?id=ind.psc_setup_use_dynamic_assessments.htm&amp;type=5&amp;language=en_US" target="_blank">Dynamic Assessments</a></td>
            </tr>
            <tr class="">
              <td data-label="Activity" class="slds-cell-wrap" style="vertical-align:top;" headers="d55649e124 ">Make decisions based on assessments that were conducted</td>
              <td data-label="Documentation Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d55649e126 "><a href="https://help.salesforce.com/s/articleView?id=ind.psc_set_up_business_rules_engine.htm&amp;type=5&amp;language=en_US" target="_blank">Business Rules Engine</a></td>
            </tr>
            <tr class="">
              <td data-label="Activity" class="slds-cell-wrap" style="vertical-align:top;" headers="d55649e124 ">Create task plans and checklists</td>
              <td data-label="Documentation Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d55649e126 "><a href="https://help.salesforce.com/s/articleView?id=ind.psc_configure_use_action_plans.htm&amp;type=5&amp;language=en_US" target="_blank">Action Plans</a></td>
            </tr>
          </tbody>
        </table>

4\. Initiate a Case Proceeding

Based on the investigator's findings, the caseworker creates a case proceeding, such as a court proceeding, an appeal, a mediation, or an arbitration. A proceeding session or hearing can include some or all case participants and some or all custody items. Constituents or their legal representatives can request case proceeding deferrals.

Work with the Salesforce admin to set up a quick action to add case proceeding participants and configure the case proceeding deferral workflow. See [Set Up Add Case Proceeding Participants Quick Action](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_case_participants_addition_case_proceeding.htm&type=5&language=en_US) and [Capture and Fulfil a Service Request](https://help.salesforce.com/s/articleView?id=ind.psc_spd_case_proceeding_request_form_create.htm&type=5&language=en_US).

5\. Record the Resolution

The caseworker records the resolution of the investigative case in case proceeding result and case episode records. See [Create a Case Proceeding Result](https://help.salesforce.com/s/articleView?id=ind.psc_create_case_proceeding_results.htm&type=5&language=en_US) and [Create a Case Episode](https://help.salesforce.com/s/articleView?id=ind.psc_create_case_episodes.htm&type=5&language=en_US).

An investigative case resolution can be through a case proceeding result, internal closure that’s outside the judicial system, discontinuance, or referral to another agency.