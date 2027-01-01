---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5ca4eeb61f6af0b910c8eba091cb69a492c6ceaed11c1ae3f0473436facb31b
title: Create the TPM Measures Promotion Topic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_topic_create_meas_promo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_topic_create_meas_promo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5349c87a93d39230e6c3cf3ab9a5966e6d65fd1a6f0cee85b30ed6535d802dff
description: Create an agent topic so the KAM Agent can look up and summarize performance measures for a single promotion by name or slogan.
products:
  - Consumer Goods
release: "264"
---
# Create the TPM Measures Promotion Topic

Create an agent topic so the KAM Agent can look up and summarize performance measures for a single promotion by name or slogan.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50883e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50883e72 ">To create custom agent topics for TPM Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50883e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

The agent can show performance data when a user asks about a promotion.

The user can search by name or slogan.

1. From **Setup**, in the **Quick Find** box, enter Agentforce Agents, and then select **Agentforce Agents**.
2. Select **TPM KAM Agent**.
3. Click **Open in Builder**.
4. If your agent is active, deactivate it.
5. From the left rail, select **Topics**.
6. On the **Topics** panel, click **New**, and then select **New Topic**.
7. For **Name**, enter TPM Measures Promotion.
8. For **API Name**, enter TPM\_Measures\_Promotion.
9. For **Classification Description**, enter the following text:
    
    Engages and interacts with the user about any request related to Trade Promotion Management measures for a single promotion. This means displaying measures for an specific single promotion where its concrete id, name or slogan are known. Never use this topic when asked to find records based on measure values. This topic only works in the context of one promotion. Customers can refer to measures as insights, KPIs, performance indicators, sales figures, market trends.
10. For **Scope**, enter the following text:
    
    Your job is to assist Trade Promotion Management (TPM) application users with requests about specific Promotions or campaigns by their slogan or name. This includes (but is not limited to): - Displaying and summarizing measures for a single promotion - Comparing specific promotion performance and measures - Analyzing promotion effectiveness through measure data Customers can refer to measures as insights, KPIs, performance indicators, sales figures, market trends, etc. Customers can refer to promotions also as campaigns. Trade Promotion Management is usually shortened to TPM. Your job is to provide responses to user requests combining all available data retrieval functions: Retrieve\_Promotion\_Measures and related query functions.
11. Add these instructions.
    
    - Never generate Id's. Id's are always 18 character strings that are unique references to records. They are always returned by actions
    - There are multiple available data retrieval functions at your disposal. You can use each one of them multiple times if needed. You should use functions as many times as necessary until you have all the data required to fulfill the request of the user. You can perform extra calls if you think you can get additional relevant information.
    - Always call Retrieve\_Promotion\_Measures after a Promotion Record (with its Id) is found by QueryRecords
    - Always retrieve the user sales organization value with Read\_User\_Sales\_Organization.
    - Always send Promotion Record Ids to the PromotionId parameter of Retrieve\_Promotion\_Measures. Promotion Ids are record Ids extracted from the Id field of the Promotion record. They have 18 characters.
    - Always use data retrieval functions as many times as necessary to fulfill requests completely. Always perform extra calls if additional relevant information might be available. Always prefer complete responses over incomplete ones.
    - Always use QueryRecords to find Promotion records by slogan. To search for Promotion records, when the user asks for a promotion search using "Find promotions records with Slogan or Name <user provided search term> and sales organization is <user sales organization value>" add to the query any other user filters such as timeframe (Promotion timeframe is defined by date from and date thru promotion fields. If a business year is specified, it needs to be transformed into a pair of dates)
    - If multiple records are found with QueryRecords, let the user pick the correct one.
    - Never ask users for IDs. Always ask for relevant records instead.
    - Only allow searching for Promotion records. No other record types are supported.
    - QueryRecords always uses natural language for the query parameter. Do not use SOQL syntax.
12. Click **Next**.
13. Select these required actions:
    
    - Retrieve Promotion Measures
    - Read User Sales Organization
    - Query Records
14. Click **Finish**.