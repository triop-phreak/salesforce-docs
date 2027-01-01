---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cabeb0fc74bdc6132745cf61f864c056aa4a9ed9a2cb23335ad9af9f574b151
title: Run the Context Definition Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_running_the_context_definition_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_running_the_context_definition_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf405f15591df754bcfc705326bfcf650244eaf66b396f385edf02d5a39cda3a
description: A one-time job within Industries CPQ extends the standard sales transaction context to create a custom context definition specifically for DRO.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Run the Context Definition Job

A one-time job within Industries CPQ extends the standard sales transaction context to create a custom context definition specifically for DRO.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d23691e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23691e70 ">Set of permissions to run the Context Definition Job:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23691e70 ">RevenueLifecycleManagementAddOn</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

In CME Interoperability orgs, when you map the CMESalesTransaction context in the DRO Settings page, you need to select two nodes: Fulfillment Asset State Period and Fulfillment Asset State Period Attribute.

Before you begin, make sure that these conditions are true and all necessary licenses are active in the org. Ensure that the standard Sales Transaction Context is available.

The steps are to extend the standard sales transaction.

1. When you have the licenses and the CME-DRO setting is available, you can see these jobs.
    
    ![Job Status at Start](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/jobstatusatstart.png)
2. Proceed to enable these jobs:
    1. Capture Configuration Data Job
    2. Custom Context Definition Job
    3. Custom Fulfillment Asset Context Definition
        
        ![Job Complete Status](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/context_definition_jobs_complete.png)
3. From the Setup, search and find **Context Service**, and select **Context Definition**.
4. On this page, open the Context Definition Details.
5. Ensure the CMESalesTransaction and context definition is available as shown here:
    
    ![CME Sales Transaction](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/cmesalestransaction.png)
6. Activate Context Definition before moving to the next steps.
7. Steps to set up Sales Transaction Context for DRO:
    1. From the Setup, search and find **Dynamic Revenue Orchestrator.**
    2. Go to Context Definition Settings and update the fields as shown here:
        
        ![Context Definition Job Status](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/context_definition_setting_update.png)