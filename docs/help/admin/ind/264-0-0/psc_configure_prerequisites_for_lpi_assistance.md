---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61197fbe3a51d761c6b5022f0513ebd06b73113119b31067dc61f32721651d2c
title: Configure Prerequisites for Constituent Agent for LPI Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_configure_prerequisites_for_lpi_assistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_configure_prerequisites_for_lpi_assistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1c3c55c04cb5196b03dd6ef7d405f96c6f733cfb0dee08340da79cec29bd499
description: Before you set up the agent to assist constituents, complete these prerequisites.
products:
  - Public Sector
release: "264"
---
# Configure Prerequisites for Constituent Agent for LPI Assistance

Before you set up the agent to assist constituents, complete these prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Enable Features for LPI Assistance

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43436e81">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43436e81 ">To configure the agent:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43436e81 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

Before you begin, make sure that your org has the required licenses and add-ons.

 
| Requirement Type | Item |
| --- | --- |
| License | Digital Engagement |
| Add-Ons | Agentforce for Public Sector and Agentforce for Public Sector Community |

This setup involves turning on the right tools and uploading your policy manuals to the agent's knowledge base.

1. Enable Einstein generative AI.
    1. From Setup, in the **Quick Find** box, enter Einstein Setup, and then select **Einstein Setup**.
    2. Turn on **Einstein**.
2. Enable Agentforce.
    1. In Setup, in the **Quick Find** box, enter Agentforce, and then select **Agentforce Agents**.
    2. Turn on **Agentforce**.

## Set Up the Retriever

Set up the retriever for Retrieval Augmented Generation (RAG).

1. From Setup, in the **Quick Find** box, enter Agentforce Data Library, and then select **Agentforce Data Library**.
2. Click **New Library** and select **Files** as the data type.
3. Upload your agency’s policy manuals and regulatory documents to the library.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)
    
    Important The system must fully index uploaded policy documents before the agent uses the information. Wait until indexing is complete before testing the agent.