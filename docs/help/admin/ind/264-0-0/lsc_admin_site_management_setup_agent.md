---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 301c6865ddf68b2d30017ffc01b96c5119d126218dd9692e01e1821d80a8ed74
title: Set Up Agentforce for Site Selection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_site_management_setup_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_setup_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e3eeee4bf7e4d331458bc118582a639c8de835ccbdbeff76f55d959eee3157c
description: Set up Agentforce for site selection when you configure the site management feature by using the guided setup. This ensures that all required settings and configurations are correctly aligned to enhance the site selection process.
products:
  - Life Sciences
release: "264"
---
# Set Up Agentforce for Site Selection

Set up Agentforce for site selection when you configure the site management feature by using the guided setup. This ensures that all required settings and configurations are correctly aligned to enhance the site selection process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud with Life Sciences Cloud licenses and Agentforce for Life Sciences Cloud, Agentforce for Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, and Einstein GPT Prompt Builder add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63686e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63686e67 ">To set up Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63686e67 ">
              <p>Health Cloud Starter</p>
              <p>AND</p>
              <p>Study Manager for Site Management</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Prompt Template Manager</p>
            </td>

          </tr>
        </tbody>
      </table>

For more information on how to set up Site Management, see [Site Management](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Site Management Settings and select it.
2. Turn on Site Management.
3. Start setting up the Site Management feature by enabling person account types, assigning permission set licenses to users, and enabling users to relate a contact to multiple accounts.
4. Set up site investigator search by enabling criteria-based search and filter and data pipeline. Configure data processing engine, default criteria-based search and filter settings, and site investigator scoring.
5. Set up interest tagging by enabling interest tags and topics for objects, creating tag categories and interest tags, and adding the interest tag components to the record pages.
6. Prepare your org for assessments by installing the Omnistudio package, assigning Omnistudio permission sets to the users, enabling discovery framework and Omnistudio metadata, and setting up prefill assessment questions.
7. Enable the Generative AI assessment generation by assigning the required permission set licenses to users, enabling Industries AI, Einstein, and generative AI assessment questions, and configuring usecase for the generative AI questionnaire.
8. Configure site feasibility scoring by updating the Care Program Detail subtype and Data Mapper, and adding the SiteManagementAssessmentDataVisualization flexcard to the research study page.
9. Configure the digital experience for your users by enabling digital experience, setting up the external user assessment feature, assigning the required permission set licenses to users, and updating the Bulk Send Assessment Email Flow with the relevant URL.
10. Configure Einstein for Site Selection Assistance by assigning the required permission set licenses to the users and turning on Einstein, Einstein Bots, and Agentforce.
11. Configure site investigator summarization by turning on summarization and context definitions, activating the required prompt template, and adding the summarization action to the search results page.
12. Configure the Site Selection Assistance agent by turning on Site Selection Assistance topic and actions, creating an Agentforce Employee agent, add topics and actions to the Agentforce Employee agent, and activating prompt template for site search filters.

- **[Create Permission Sets](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_create_per_sets_agentforce.htm&release=264.0.0&type=5)**  
    Create permission sets for the Site Selection Assistance agent that you created, and assign those permission sets to your users.