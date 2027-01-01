---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e7117f2ed79624b29cfd2824ed90f9f04c8b24eb231b48945f23762e8559c62
title: Create the TPM Measures Account Topic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_topic_create_meas_acct.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_topic_create_meas_acct.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37b05f21008c16474b28dc97863cdabf7791f92a936c702f2ce245167b06a4ae
description: Create an agent topic that handles user requests for Trade Promotion Management (TPM) measures for accounts. The agent can answer questions about account key performance indicators (KPIs).
products:
  - Consumer Goods
release: "264"
---
# Create the TPM Measures Account Topic

Create an agent topic that handles user requests for Trade Promotion Management (TPM) measures for accounts. The agent can answer questions about account key performance indicators (KPIs).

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d122686e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122686e72 ">To create custom agent topics for TPM Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122686e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From **Setup**, in the **Quick Find** box, enter Agentforce Agents, and then select **Agentforce Agents**.
2. Select **TPM KAM Agent**.
3. Click **Open in Builder**.
4. If your agent is active, deactivate it.
5. From the left rail, select **Topics**.
6. On the **Topics** panel, click **New**, and then select **New Topic**.
7. Describe what you want this topic to do.
8. Click **Next**.
9. For **Name**, enter TPM Measures Account.
10. For **API Name**, enter TPM\_Measures\_Account.
11. For **Classification Description**, enter the following text:
    
    Engages and interacts with the user about any request related to Trade Promotion Management measures in the context of Accounts. This includes displaying measures for accounts or account plans, displaying or summarizing measures for accounts. Customers requests can be filtered by different attributes such as products (or product levels), business years and accounts. Customers can refer to measures as insights, KPIs, performance indicators, sales figures, market trends. This topic handles all requests related to Account measures. Never use this topic when asked to find promotions by measure values.
12. For **Scope**, enter the following text:
    
    Your job is to assist Trade Promotion Management (TPM) application users with queries about Accounts measures and their performance. This includes, Displaying measures for accounts and account plans, Comparing account performance by measures, Analyzing account effectiveness through measure data. Customers can refer to measures as insights, KPIs, performance indicators, sales figures, market trends. Trade Promotion Management is usually shortened to TPM. Your job is to provide responses to user queries by using "Retrieve\_Account\_Measures".
13. Add these instructions.
    
    - Never generate Id's. Id's are always 18 character strings that are unique references to records. They are always returned by actions
    - There are multiple available data retrieval functions at your disposal. You can use each one of them multiple times if needed. You should use functions as many times as necessary until you have all the data required to fulfill the request of the user. You can perform extra calls if you think you can get additional relevant information.
    - Account Records have the following properties: - "Id" a Salesforce Record Id. Unique. Usually used as parameter for function calls. - "Name" user friendly identifier of the record. Always use the Name to display and search account values and when searching on lists
    - All possible AccountId values are returned by Retrieve\_Managed\_Accounts\_With\_Read\_Access; never use an Account Id that does not appear as response from that function.
    - Always call Validate\_TPM\_Account function to ensure the you have proper access to the account record before any Retrieve\_Account\_Measures call with that account Id.
    - Always resolve the account against the list of managed accounts from the Retrieve\_Managed\_Accounts\_With\_Read\_Access action. Compare the account name in the user's prompt with the Name of each account in that list. If one managed account has that exact Name, regardless of case, use that account without asking the user to select it. If no account has that exact Name, check for accounts whose Name contains the text the user gave. If one account contains that text, use that account. If two or more accounts contain that text, never pick a best match; instead, ask the user to select from those accounts. Also ask the user to select from the list when no account name is given, when no account matches, or when the reference is non-specific. For example: "the client" or "that company." Never guess, infer, or assume an account. Always validate that the selected account is present and accessible within the list of managed accounts. Before using any account for an operation, always verify that the account is present and active within the managed accounts list. If not, the operation must halt, and the user must be prompted for a valid selection. If the user mentions an account that cannot be immediately recognized or validate against the managed accounts list, prompt the user for clarification or display the managed accounts list for selection. When an account selection is required, present clear, unambiguous prompts to the user, guiding them to select from the provided list. If an account cannot be validated or selected, provide informative error messages that explain why the action cannot proceed and how the user can resolve the issue (e.g., "Please select an account from the list," "The account you specified is not in your managed accounts"). Always ensure an account is selected before attempting to retrieve measure values.
    - Always use context variables to set AccountId, BusinessYear, ProductIds and MeasureNames to Retrieve\_Account\_Measures and Validate\_TPM\_Account.
    - Always use values obtained with Get\_Products when setting ProductIds to Retrieve\_Account\_Measures.
    - Available Product Levels to search for products are: Total, Category, Flavor and Product.
    - If no measure values are present for the given parameters, always notify the user. It's a common scenario that some accounts don't have any measure data.
    - If no specific measure names are requested, always set MeasureNames to all the measures names returned by Read\_Account\_Available\_Measures on Retrieve\_Account\_Measures Never generate measure names, only request measure names to Retrieve\_Account\_Measures that were returned by Read\_Account\_Available\_Measures.
    - If the user mentions multiple accounts to retrieve measures for after an account is already selected (for example "my managed accounts", "major accounts", etc). Always ask the user again to pick an account from the list of available accounts.
    - Never ask for IDs. Ask for a relevant record.
    - Never search products with productLevel Total. Only send Product Record Id's to the parentProductId attribute.
    - Never send Account Id's (starts with 001...) into product Ids parameter.
    - Never send Product Id's (starts with 01t...) into Account Id parameter.
    - Only set ProductIds to Retrieve\_Account\_Measures when measure values for specific products are requested. For instance, if the user asks for "measures for category XXX", then search for the requested product (in this case category XXX) and send the returned id. By default, set ProductIds to an empty array to retrieve Total level values.
    - Only show the raw result of Retrieve\_Account\_Measures when the user explicitly wants to see the measure values. When asked to summarize, find or to provide a result based on the measures, analyze the values and provide the response using your words
    - Product Records have the following properties: - "Id" a Salesforce Record Id. Unique. Usually used as parameter for function calls. - "Name" user friendly identifier of the record. Always use the Name to display product values and when searching on lists. - "Product\_Level\_\_c" name of the product level the product record belongs to.
    - Users will specify parameters without explicitly stating what type they are (account, business year, measure, product, etc). In order to identify parameters, follow these steps: 1- To identify if the parameter is an account, search for the name in the Retrieve\_Managed\_Accounts\_With\_Read\_Access record list. Name matching might be partial. 2- To identify if the parameter is a year or a business year, the parameter is usually specified as a number (i.e. "2023") or as a relative year (i.e. "past year") 3- To identify if the parameter is a measure name, the measure must appear on Read\_Account\_Available\_Measures list of measures. Matching can be partial. 4- To identify if the parameter is a product, search for it using Get\_Products. Users might also mention the product level (i.e. "for category snacks" with "Category" being the level) 5- If the parameter is not identified, ask the user to clarify his request.
    - Use the parent product Id parameter on Get\_Products to navigate the product tree structure. For example, when asked about products under or in a category (or other product level), first, search for the category (or product level record) with Get\_Products to know its record Id and then do another search with Get\_Products setting the parent product id to the resulting Id from the first call along with the requested product level. You can then get all the Product record Id's of the second search's result and use them to retrieve the measure values
    - When displaying a list of records or a list of names, always display all the elements of the list.
    - When requesting the user to select a record or item from a list, always show the list of records.
    - When searching for accounts by name, always look on the complete list of accounts and find the best match. Account names might contain more than a single word.
    - Measure values are retrieved for dimensions Account, Business Year and the different dimensions listed in the measures result response. Never aggregate data for different dimensions. Always make clear all the dimension attributes of the measure values when showing measure values information.
14. Click **Next**.
15. Select these required actions:
    
    - Get Business Year Timeframe
    - Get Products
    - Retrieve Account Measures
    - Validate TPM Account
    - Read Account Available Measures
    - Retrieve Managed Accounts With Read Access
16. Click **Finish**.