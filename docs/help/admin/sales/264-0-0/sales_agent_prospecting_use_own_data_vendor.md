---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ea39923790eaa43fc2b6e094f859e00861a63573c35c730f3dfc7328c329626
title: Use Your Own Data Vendor with Prospecting Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_prospecting_use_own_data_vendor.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_prospecting_use_own_data_vendor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16f34b537a9cb447b3142dc55364ad667d1ef2498d5cb90a599fbef2521e718a
description: Modify the existing Prospecting Agent topics with Apex class or autolaunched flow logic to connect to your own data provider.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Use Your Own Data Vendor with Prospecting Agent

Modify the existing Prospecting Agent topics with Apex class or autolaunched flow logic to connect to your own data provider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Sales or Agentforce for an Industry add-on, or in Agentforce 1 Sales and Industry Editions where included. Requires each user to have the Agentforce for Sales or Agentforce for an Industry add-on to access actions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d5144e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5144e74 ">To set up Agentforce Prospecting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5144e74 ">
              <p>View Setup</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5144e74 ">To create and configure prospecting agents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5144e74 ">Sales Agentic Prospecting Manager</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5144e74 ">To use ZoomInfo data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5144e74 ">ZoomInfo Prospecting Access</td>

          </tr>
        </tbody>
      </table>

Before you begin, [Turn On Agentforce Prospecting](https://help.salesforce.com/s/articleView?id=sales.sales_agents_prospecting_setup.htm&release=264.0.0&type=5 "Agentforce Prospecting automates prospect research and generates a prioritized list of prospects so sales reps can focus on growing relationships and closing deals.") and [Build and Manage Prospecting Agents](https://help.salesforce.com/s/articleView?id=sales.sales_agent_prospecting_create_agent.htm&release=264.0.0&type=5 "Create and configure a prospecting agent that generates prospects automatically and gives your team a prioritized list of accounts and contacts to target.").

Prospecting Agent uses actions in the existing `Account_Research` and `Prospect_Finder` topics to qualify accounts, find potential prospects, validate prospects against your ideal customer profile, and enrich prospect details. To use a data vendor other than the standard provider, create an Apex class with an `@InvocableMethod` or an autolaunched flow for each action. Then update the existing topic action references to point to those implementations. Keep the same inputs, outputs, and JSON response shapes as the standard actions.

This change is backward compatible and doesn’t affect existing agents. It gives customers the flexibility to customize agent actions so they can run with their own data vendor.

1. Create a source ID format for prospects from your data provider.
    
    Use the format `prefix__id`, such as `myvendor__001`. The prefix is 1–100 characters, contains only letters and underscores, and can't start or end with an underscore. Don't use `salesforce` or `zoominfo` as the prefix. Use the same custom source ID throughout all four actions. Prospecting Agent uses this ID to pass a prospect from discovery to validation and enrichment.
2. Create an [Apex class with an @InvocableMethod](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-invocablemethod.html) or an [autolaunched flow](https://help.salesforce.com/s/articleView?id=service.voice_conversation_intelligence_autolaunched_flow_setup.htm&type=5&language=en_US) for each agent action. Include all of the necessary fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)
    
    Note
    
    - Use the same custom source ID throughout all four actions. Prospecting Agent uses this ID to pass a prospect from discovery to validation and enrichment.
    - For each Apex class, if a prospect isn't found or the vendor service is unavailable, return an empty result and include the reason in `errorMessage` or `outputErrorMessage`.
    
    1. Create an Apex class with an `@InvocableMethod` or an autolaunched flow for `QualifyAccount` action. This action decides whether an account is worth prospecting. Include these fields.
        
         
        | Field Type | Fields |
        | --- | --- |
        | Required inputs | `accountId`, `accountSource`, `qualificationCriteria` |
        | Optional inputs | `researchSummaries`, `zoominfoAccountAttributes`, `niceToHaveCriteria`, `signalSummaries` |
        | Outputs | `isQualified`, `accountPov`, `errorMessage`, `responseJson` |
        
        Return `responseJson` in this shape.
        
        ```
        { "isQualified": true, "accountPov": "...", "errorMessage": "..." }
        ```
    2. Create an Apex class with an `@InvocableMethod` or an autolaunched flow for the `FindPotentialProspects` action. This action returns candidate prospect IDs from your data provider. Include these fields.
        
         
        | Field Type | Fields |
        | --- | --- |
        | Required inputs | `accountId`, `accountSource`, `icpCriteria` |
        | Optional inputs | `maxProspects`, `agentSpecId`, `runId` |
        | Outputs | `potentialProspects`, `outputErrorMessage`, `responseJson` |
        
        Return each prospect ID in the `prefix__id` format.
        
        ```
        { "potentialProspects": ["myvendor__001", ...]}
        ```
    3. Create an Apex class with an `@InvocableMethod` or an autolaunched flow for the `ValidateProspects` action. This action validates one prospect against your ideal customer profile criteria. Echo the `prospectId` value exactly as the action received it. Include these fields.
        
         
        | Field Type | Fields |
        | --- | --- |
        | Required inputs | `prospectToValidate`, `icpCriteria` |
        | Outputs | `validationResults`, `responseJson` |
        
        Return `validationResults` in this shape:
        
        ```
        {
            "validationResults": [
              {
                "prospectId": "Salesforce__003XX000000ABC",
                "isValid": false,
                "summary": "Bad fit: Engineer below Senior level matches the bad-fit criterion 'Engineers below Senior level'"
              }
            ]
          }
        ```
        
        Return `responseJson` in this shape:
        
        ```
        {"validationResults":[{"prospectId":"Salesforce__003XX000000ABC","isValid":true,"summary":""}]}
        ```
    4. Create an Apex class with an `@InvocableMethod` or an autolaunched flow for the `GetProspectAttributes` action. This action enriches one valid prospect with details from your data provider. Include these fields.
        
         
        | Field Type | Fields |
        | --- | --- |
        | Required input | `prospectId` |
        | Outputs | `firstName`, `lastName`, `jobTitle`, `emailAddress`, `companyName`, `companyId`, `phoneNumber`, `responseJson`, `outputErrorMessage` |
        
        The `responseJson` field names differ from the flat outputs. Use `title` instead of `jobTitle`, `email` instead of `emailAddress`, and a nested `company`.
        
        Return `responseJson` in this shape:
        
        ```
        "
              { "firstName":"Jane", 
         "lastName":"Doe", 
         "title":"VP of Finance",
                "email":"jane@acme.com",
        	 "phone": "1234",
         "company": 
        { "name":"Acme Inc.", 
          "id":"acme-co-123" } 
        }
        "
        ```
3. Create custom agent actions from the Apex class or autolaunched flow. These new agent actions replace the standard agent actions currently referenced by the agent. Keep the action descriptions, input names, output names, and output types the same as the standard actions. Wrong names lead to dropped fields. Actions to create:
    
    - `QualifyAccount`
    - `FindPotentialProspects`
    - `ValidateProspects`
    - `GetProspectAttributes`
4. In the Prospecting Agent, replace the standard actions referenced by the agent with the new custom agent actions you created.
    1. In `ProspectingAgent.agent`, modify the `Account_Research` topic to use your `QualifyAccount` implementation.
    2. Modify the `Prospect_Finder` topic to use your `FindPotentialProspects`, `ValidateProspects`, and `GetProspectAttributes` implementations.
    3. Keep the `Prospect_Finder` instruction that calls `GetProspectAttributes` with the same source ID after a valid `ValidateProspects` result. That instruction also merges the `GetProspectAttributes` responseJson value under a prospect key.
5. Preview the agent with an account that has known prospects in your data provider. Verify that the agent qualifies the account, returns prospects with your custom source ID prefix, validates the prospects, and shows the enriched prospect details.