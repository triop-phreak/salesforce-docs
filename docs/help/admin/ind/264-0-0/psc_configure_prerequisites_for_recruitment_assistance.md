---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee287e3d4e837baf86e155a1e6e372be920e35ed7795ba4b6decc94de261b4b2
title: Configure Prerequisites for Recruitment Assistance with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_configure_prerequisites_for_recruitment_assistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_configure_prerequisites_for_recruitment_assistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8b82d583e214aa03a2918737c9740e827a2d18a64d20851e3224bace397a3d0
description: Before you set up the agent to assist potential job applicants, complete these prerequisites.
products:
  - Public Sector
release: "264"
---
# Configure Prerequisites for Recruitment Assistance with Agentforce

Before you set up the agent to assist potential job applicants, complete these prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Enable Features for Recruitment Assistance

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62365e81">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62365e81 ">To configure the agent:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62365e81 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

Before you begin, make sure that your org has the required licenses and add-ons:

Required Licenses

Agentforce and Data Cloud licenses.

Required Add-Ons

Public Sector Generative AI Addon.

This setup involves turning on the right tools and uploading your recruitment policy manuals to the agent's knowledge base.

Turn on Org Preferences.

1. From Setup, in the **Quick Find** box, enter Public Sector Solutions Settings, and then select **General Settings**.
2. Turn on **Einstein Generative AI for Public Sector**.

## Set Up the Retriever

Set up the retriever for Retrieval Augmented Generation (RAG).

1. From Setup, in the **Quick Find** box, enter Agentforce Data Library, and then select **Agentforce Data Library**.
2. Click **New Library** and select **Files** as the data type.
3. Upload your agency’s recruitment FAQ documents, mission statements, and policy manuals to the library.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note The system must fully index uploaded policy documents before the agent uses the information. Wait until indexing is complete before testing the agent.