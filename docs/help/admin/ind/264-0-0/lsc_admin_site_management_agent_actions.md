---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b81d2cedcdd628c60f9400168bba7bd0116eb04fe8fe285cb1a6349848dc55f9
title: Agentforce Actions for Site Selection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_site_management_agent_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_agent_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bbdc21d1503080935be6a17ae6fc1f19c0fa7ef8e3e8cc4bb2da375fdc35041
description: Site Management bundles certain standard agent actions with the Site Selection Assistance Agent topic.
products:
  - Life Sciences
release: "264"
---
# Agentforce Actions for Site Selection

Site Management bundles certain standard agent actions with the Site Selection Assistance Agent topic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud with Life Sciences Cloud licenses and Agentforce for Life Sciences Cloud, Agentforce for Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, and Einstein GPT Prompt Builder add-on licenses.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The user interface of this product is available in English only and may not be fully supported in other languages.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d204221e60">Agent Action</th>
        <th class="slds-cell-wrap" scope="col" id="d204221e63">description</th>
        <th class="slds-cell-wrap" scope="col" id="d204221e66">EXAMPLE UTTERANCES</th>
        <th class="slds-cell-wrap" scope="col" id="d204221e69">EXAMPLE usecase</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Agent Action" headers="d204221e60">Get Site Search Filters for Research study</td>
        <td class="slds-cell-wrap" data-label="description" headers="d204221e63">Gets the site search filters for a research study using the research study record
          ID as the input.</td>
        <td class="slds-cell-wrap" data-label="EXAMPLE UTTERANCES" headers="d204221e66">
          <ul>
            <li>
              <p>"Find sites for research study "Oncology Research Study""</p>
            </li>

            <li>
              <p>"Search for sites matching research study "Oncology Research Study""</p>
            </li>

          </ul>

        </td>
        <td class="slds-cell-wrap" data-label="EXAMPLE usecase" headers="d204221e69">A study manager wants to identify clinical trial sites for conducting an Oncology
          research study.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Agent Action" headers="d204221e60">Add Sites Search Results to Study</td>
        <td class="slds-cell-wrap" data-label="description" headers="d204221e63">Calls the AddSitesToStudy flow to create care program site records from the care
          site investigator searchable field records and the research study records.</td>
        <td class="slds-cell-wrap" data-label="EXAMPLE UTTERANCES" headers="d204221e66">
          <ul>
            <li>"Add care site investigators
              1O7VW000001AzEX0A0,1O7VW000001AzEZ0A0,1O7VW000001AzEa0AK to study "Oncology Research
              Study""</li>

            <li>"Include care site investigators
              1O7VW000001AzEX0A0,1O7VW000001AzEZ0A0,1O7VW000001AzEa0AK in study "Oncology Research
              Study""</li>

          </ul>

        </td>
        <td class="slds-cell-wrap" data-label="EXAMPLE usecase" headers="d204221e69">A study manager wants to add the search results to an Oncology research
          study.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Agent Action" headers="d204221e60">Add Site and Investigator to Study</td>
        <td class="slds-cell-wrap" data-label="description" headers="d204221e63">Creates a care program site record from a healthcare facility, healthcare provider,
          and research study record.</td>
        <td class="slds-cell-wrap" data-label="EXAMPLE UTTERANCES" headers="d204221e66">
          <ul>
            <li>"Add facility "Cleveland Clinic Sports Medicine" and investigator "Dr. Vikram
              Reddy" to study "Oncology Research Study"",</li>

            <li>"Connect site "Cleveland Clinic Sports Medicine" and investigator "Dr. Vikram
              Reddy" to study "Oncology Research Study""</li>

          </ul>

        </td>
        <td class="slds-cell-wrap" data-label="EXAMPLE usecase" headers="d204221e69">A study manager wants to add the sites and investigators to an Oncology research
          study.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Agent Action" headers="d204221e60">Summarize Site</td>
        <td class="slds-cell-wrap" data-label="description" headers="d204221e63">Summarizes the details of a healthcare facility, such as its location, facilities,
          specialties, resources, accreditations, performance, and quality compliance in the context
          of a research study.</td>
        <td class="slds-cell-wrap" data-label="EXAMPLE UTTERANCES" headers="d204221e66">
          <ul>
            <li>Summarize Site "Cleveland Clinic Sports Medicine" for research study "Oncology
              Research Study""</li>

            <li>"Provide site information for "Cleveland Clinic Sports Medicine" in study
              "Oncology Research Study""</li>

          </ul>

        </td>
        <td class="slds-cell-wrap" data-label="EXAMPLE usecase" headers="d204221e69">A study manager wants to view the critical information on the care program site
          where an Oncology research study can be conducted.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Agent Action" headers="d204221e60">Summarize Investigator</td>
        <td class="slds-cell-wrap" data-label="description" headers="d204221e63">Summarizes the healthcare provider record for a specific research study.</td>
        <td class="slds-cell-wrap" data-label="EXAMPLE UTTERANCES" headers="d204221e66">
          <ul>
            <li>"Summarize Investigator "Dr. Vikram Reddy" for research study "Oncology Research
              Study""</li>

            <li> "Get provider summary for "Dr. Vikram Reddy" in research "Oncology Research
              Study""</li>

            <li> "Get provider summary for "Dr. Vikram Reddy" in research "Oncology Research
              Study""</li>

          </ul>

        </td>
        <td class="slds-cell-wrap" data-label="EXAMPLE usecase" headers="d204221e69">A study manager wants to view the critical information on the site investigator who
          can conduct an Oncology research study.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Agent Action" headers="d204221e60">Send Site Feasibility Assessments</td>
        <td class="slds-cell-wrap" data-label="description" headers="d204221e63">Sends the feasibility assessments to the sites using careProgramSiteIds,
          omniscriptId, and expiryDate as the input.</td>
        <td class="slds-cell-wrap" data-label="EXAMPLE UTTERANCES" headers="d204221e66">
          <ul>
            <li> "Send feasibility assessments for research study "Oncology Research Study""</li>

            <li>"Start site evaluation for study "Oncology Research Study" with feasibility
              process"</li>

            <li> "Send feasibility assessment for research study "Oncology Research Study" using
              process "Initial Site Feasibility Assessment" to care program sites
              184VW000001AzEX,184VW000001AzEY with expiry date "23th May 2025""</li>

          </ul>

        </td>
        <td class="slds-cell-wrap" data-label="EXAMPLE usecase" headers="d204221e69">A study manager wants to send feasibility assessments to sites where an Oncology
          research study can be conducted.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Agent Action" headers="d204221e60">Go to Care Program Sites</td>
        <td class="slds-cell-wrap" data-label="description" headers="d204221e63">Follow-up action to navigate to the care program sites after they’re added to a
          research study. </td>
        <td class="slds-cell-wrap" data-label="EXAMPLE UTTERANCES" headers="d204221e66">N/A</td>
        <td class="slds-cell-wrap" data-label="EXAMPLE usecase" headers="d204221e69">N/A</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Agent Action" headers="d204221e60">Get Omniscript IDs From Research Study</td>
        <td class="slds-cell-wrap" data-label="description" headers="d204221e63">Calls the OmniFrmRschStdy flow to get all the assessments associated with the care
          program.</td>
        <td class="slds-cell-wrap" data-label="EXAMPLE UTTERANCES" headers="d204221e66">N/A</td>
        <td class="slds-cell-wrap" data-label="EXAMPLE usecase" headers="d204221e69">N/A</td>
      </tr>
    </tbody></table>

#### See Also

- [_Salesforce Help_: Agent Actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions.htm&language=en_US)
- [_Salesforce Help_: Life Sciences | Add Site and Investigator to Study](https://help.salesforce.com/s/articleView?id=ai.agent_ref_lsc_add_site_and_investigator_to_study.htm&language=en_US)
- [_Salesforce Help_: Life Sciences | Add Sites Search Results to Study](https://help.salesforce.com/s/articleView?id=ai.agent_ref_lsc_add_site_search_results.htm&language=en_US)
- [_Salesforce Help_: Life Sciences | Get Omniscript IDs From Research Study](https://help.salesforce.com/s/articleView?id=ai.agent_ref_lsc_get_omniscript_ids.htm&language=en_US)
- [_Salesforce Help_: Life Sciences | Get Site Search Filters for Research Study](https://help.salesforce.com/s/articleView?id=ai.agent_ref_lsc_get_site_search_filters.htm&language=en_US)
- [_Salesforce Help_: Life Sciences | Go to Care Program Sites](https://help.salesforce.com/s/articleView?id=ai.agent_ref_lsc_go_to_care_program_sites.htm&language=en_US)
- [_Salesforce Help_: Life Sciences | Send Site Feasibility Assessments](https://help.salesforce.com/s/articleView?id=ai.agent_ref_lsc_send_site_feasibility_assessments.htm&language=en_US)
- [_Salesforce Help_: Life Sciences | Summarize Investigator](https://help.salesforce.com/s/articleView?id=ai.agent_ref_lsc_summarize_investigator.htm&language=en_US)
- [_Salesforce Help_: Life Sciences | Summarize Site](https://help.salesforce.com/s/articleView?id=ai.agent_ref_lsc_summarize_site.htm&language=en_US)