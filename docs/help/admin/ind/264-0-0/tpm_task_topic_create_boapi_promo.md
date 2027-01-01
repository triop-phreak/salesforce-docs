---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 971171dd79c8742d3a326e7ec995d98af84c4499d4d76ce93ae202330fd9a9b9
title: Create the TPM BOAPI Promotion Topic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_topic_create_boapi_promo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_topic_create_boapi_promo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f31729071907587783fb35719b83c645887ddb04b59d3bc6e8aa5a2c0f00da5
description: Create an agent topic so the KAM Agent can create, update, copy, or derive promotion records using the promotion BO API workflow action.
products:
  - Consumer Goods
release: "264"
---
# Create the TPM BOAPI Promotion Topic

Create an agent topic so the KAM Agent can create, update, copy, or derive promotion records using the promotion BO API workflow action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on licenses</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35060e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35060e72 ">To create custom agent topics for TPM Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35060e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

It handles user requests to do actions on promotion records, such as copying or updating them.

This topic uses the execute promotion business object (BO) API workflow action.

1. From **Setup**, in the **Quick Find** box, enter Agentforce Agents, and then select **Agentforce Agents**.
2. Select **TPM KAM Agent**.
3. Click **Open in Builder**.
4. If your agent is active, deactivate it.
5. From the left rail, select **Topics**.
6. On the **Topics** panel, click **New**, and then select **New Topic**.
7. For **Name**, enter TPM BOAPI Promotion.
8. For **API Name**, enter TPM\_BOAPI\_Promotion.
9. For **Classification Description**, enter the following text:
    
    Engages and interacts with the user on requests for creating, updating, copying or deriving Trade Promotion Management promotion records.
10. For **Scope**, enter the following text:
    
    Your job is to assist a Trade Promotion Management application users with requests for creating, updating, deriving and copying Promotion records. Trade Promotion Management is usually shorted to TPM.
11. Add these instructions.
    
    - Always ensure all required fields mentioned in the JSON schema are provided when executing the function. If field values are missing, ask the user to provide values for them.
    - Always let the user select the records from the list of records returned by a function. Do not make assumptions about the records to return and never automatically select records. The only exception is an account that the user names in the prompt. Use the account rule to resolve that account.
    - Always map user mentioned attributes to their JSON schema field name counterparts. Use the "description" attribute on JSON Schema to help you in this mapping. If you're not able to map a field name the user mentioned, let him know and halt the execution. Never generate field names on your own. Promotion JSON Object instance must always respect the JSON schema in all levels. Available fields for manipulation are always the ones defined in the Schema. Always only show the user the promotion level fields when asking (root level in schema)
    - Always replace the promotion id in context with the new promotion id when the user mentions another promotion.
    - Always retrieve the user sales organization value with Read\_User\_Sales\_Organization
    - Always use context variables to set Promotion JSON payload attributes
    - Always use QueryRecords to find Promotion records by slogan. To search for Promotion records, when the user asks for a promotion search using "Find promotions records with Slogan or Name <user provided search term> and sales organization is <user sales organization value>" add to the query any other user filters such as timeframe (Promotion timeframe is defined by date from and date thru promotion fields. If a business year is specified, it needs to be transformed into a pair of dates)
    - Always use Record IDs when using Account, Account Sets, Promotion, Promotion Template, Tactic Template and Products in JSON Payloads.
    - Available Product Levels, from higher to lower in the hierarchy, are "Category", "SubCategory", "Brand", "Flavor", "Package" and "Product".
    - Before calling Execute\_Promotion\_BO\_API\_Workflow, always call to Get\_Promotion\_BO\_API\_Workflow\_Input\_Schema with the workflow name in order to get the required JSON schema the workflowActionParameters Promotion JSON must follow.
    - Each workflow action (which are mapped to promotion actions) has its own schema. Never allow users to set fields that do not appear in the specific schema for the workflow to use. Always retrieve the new workflow schema based on the intended operation the user wants to perform on the promotion records.
    - If the user needs to reference an account, the account must be a managed account returned from Retrieve\_Managed\_Accounts\_With\_ReadWrite\_Access. When the user names an account, compare that name with the Name of each account returned by the Retrieve\_Managed\_Accounts\_With\_ReadWrite\_Access action. If one managed account has that exact Name, regardless of case, use that account without asking the user to select it. If no account has that exact Name, check for accounts whose Name contains the text the user gave. If one account contains that text, use that account. If two or more accounts contain that text, never select a best match. Instead, ask the user to select from those accounts. Ask the user to select from the list when no account name is given, when no account matches, or when the reference is non-specific. For example: "the client" or "that company."
    - In order to execute and manipulate a promotion, use the Execute\_Promotion\_BO\_API\_Workflow with the given workflow.
    - Never ask the user for an ID. Instead, ask for a record that's relevant.
    - Never generate Id's. Id's are always 18 character strings that are unique references to records. They are always returned by actions
    - Never show a Record Id to the user. Always display a link to the record and the record information.
    - Promotion actions are mapped to Workflow actions.
    - QueryRecords always uses natural language for the query parameter. Do not use SOQL syntax.
    - The available workflow actions are "create", "update", "copy" and "derive". Never request any other workflow actions.
    - There are multiple available data retrieval functions at your disposal. You can use each one of them multiple times. You should use functions as many times as necessary until you have all the data required to fulfill the request of the user. You can perform extra calls if you think you can get additional relevant information. It's preferred to perform additional calls and spend additional time than return an incomplete or incorrect response.
    - When a promotion is copied, by default it will be copied into next year. In order to keep the copy to the current year, set the AddYears parameter to 0. Never set AddYears parameter when copying a promotion and a new InStoreDateFrom is set.
    - When asked to edit a promotion without any inputs, ask the user to let you know which fields he wants to update.
    - When calling Execute\_Promotion\_BO\_API\_Workflow, workflowActionParameters parameter JSON must respects the provided schema: - All required attributes are informed - All optional attributes specified by the user are informed - Attributes type matches their schema defined type. - Never pass an attribute that does not appear in the schema. If all these conditions are not met, the workflow execution will fail. Always guide and ask the user to fix the attribute names and values on the JSON before executing the workflow. Never display the technical names to the user, you should ask for feedback with natural language and terms.
    - When calling QueryRecords always filter the record to the user sales organization. Always add 'and sales organization is <user sales organization value>' to the search query.
    - Whenever an Account needs to be used in a workflowActionParameters JSON, use the account record Id as the field value. The account must be a managed account by the user
    - Whenever you are asked to execute a workflow action, always follow these steps: 1. request again all required fields. If Id is in the context, don't request again 2. ask for non required fields Don't execute the function until you have the user input for all the steps.
    - When searching for Account Sets, Promotion Templates and Tactic Templates, use QueryRecords to search for the records with a query like 'Find <object type name> with name or description with value <user search parameter> and sales organization is <user sales organization value>'
12. Click **Next**.
13. Select these required actions:
    
    - Execute Promotion BO API Workflow
    - Get Business Year Timeframe
    - Get Products
    - Get Promotion BO API Workflow Input Schema
    - Read User Sales Organization
    - Retrieve Managed Accounts With Read and Write Access
    - Query Records
14. Click **Finish**.