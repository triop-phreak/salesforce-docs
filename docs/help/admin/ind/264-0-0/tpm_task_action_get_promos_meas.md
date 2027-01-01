---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85502d39e91a07549b8e775751be9f0d3810de2000359143bec44cd597a57cc8
title: Create the Retrieve Promotions Measures Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_action_get_promos_meas.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_get_promos_meas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ef6a2fa997c401865d71ae47aa5d9b9790406b1ac9bbcf3f7b7151877ff15b9
description: Create a custom action that gets all measures for promotions associated with a specific account. This action allows the agent to filter data based on products, product levels, and other criteria to answer user questions about promotion performance.
products:
  - Consumer Goods
release: "264"
---
# Create the Retrieve Promotions Measures Action

Create a custom action that gets all measures for promotions associated with a specific account. This action allows the agent to filter data based on products, product levels, and other criteria to answer user questions about promotion performance.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109681e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109681e72 ">To create custom agent actions for TPM Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109681e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From **Setup**, in the **Quick Find** box, enter Agentforce Assets, and then select **Agentforce Assets**.
2. Click **Actions**, and then click **New Agent Action**.
3. Set the initial attributes:
    - `Reference Action Type`: Flow
    - `Reference Action`: CGCloud: Get Promotions Measures
4. Enter `Retrieve Promotions Measures` for the **Agent Action Label** field and `Retrieve_Promotions_Measures` for the **Agent Action API Name** field.
5. In the **Agent Action Instructions** field, enter: Finds and retrieves the measure values for the promotions of the given account for the given products or product levels and filters.
6. In the **Loading Text** field, enter Retrieving measures.
7. Configure the input variables.
    
    `AccountId`
    
    - Instructions: Record Id of the Account to retrieve data for. Must be a user selected account from the list of managed accounts.
    - Select the **Require Input** checkbox.
    - Clear the **Collect data from user** checkbox.
    
    `DateFrom`
    
    - Instructions: Start of the timeframe for the requested data.
    - Select the **Require Input** checkbox.
    - Clear the **Collect data from user** checkbox.
    
    `DateThru`
    
    - Instructions: End of the timeframe for the requested data.
    - Select the **Require Input** checkbox.
    - Clear the **Collect data from user** checkbox.
    
    `MeasureNames`
    
    - Instructions: Requested Measures. The value for each of the measures of this parameter will be returned in the response. Only measures returned from the available measures list are supported.
    - Select the **Require Input** checkbox.
    - Clear the **Collect data from user** checkbox.
    
    `ProductIds`
    
    - Instructions: The collection of product IDs used to get the associated measures. In the absence of any input, measures for the Total product level are returned.
    - Select the **Require Input** checkbox.
    - Clear the **Collect data from user** checkbox.
    
    `PromotionPhases`
    
    - Instructions: List of promotion Phases to filter data. If not provided, all will be considered.
    - Clear the **Require Input** checkbox.
    - Clear the **Collect data from user** checkbox.
    
    `PromotionTemplateIds`
    
    - Instructions: List of promotion templates to filter data. Promotion records will be filtered according to the provided templates. If not provided, all will be considered.
    - Clear the **Require Input** checkbox.
    - Clear the **Collect data from user** checkbox.
    
    `PromotionTimeframe`
    
    - Instructions: Promotion timeframe. Promotion records will be filtered according to the provided timeframe. Only allowed values are "starting", "overlapping" or "including".
    - Clear the **Require Input** checkbox.
    - Clear the **Collect data from user** checkbox.
    
    `OrderBy`
    
    - Instructions: Sets the ordering of the Promotion entries for each measure. Allowed values are "ASC" and "DESC". By default no ordering is applied.
    - Clear the **Require Input** checkbox.
    - Clear the **Collect data from user** checkbox.
8. Configure the output variables.
    
    `AccountId`
    
    - Instructions: Id of the account the measures reference
    - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
    - **Output Rendering**: Text
    
    `DateFrom`
    
    - Instructions: Timeframe Start
    - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
    - **Output Rendering**: Date
    
    `DateThru`
    
    - Instructions: Timeframe End
    - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
    - **Output Rendering**: Date
    
    `MeasureNames`
    
    - Instructions: Measures retrieved on the request.
    - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
    - **Output Rendering**: Text
    
    `OrderBy`
    
    - Instructions: Result Ordering.
    - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
    - **Output Rendering**: Text
    
    `ProductIds`
    
    - Instructions: Product Ids requested
    - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
    - **Output Rendering**: Text
    
    `PromotionPhases`
    
    - Instructions: Promotion Phases used to filter
    - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
    - **Output Rendering**: Text
    
    `PromotionTemplateIds`
    
    - Instructions: Promotion Templates used to filter
    - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
    - **Output Rendering**: Text
    
    `PromotionTimeframe`
    
    - Instructions: Timeframe used to filter
    - Clear the **Filter from Agent Action** and **Show in conversation** checkboxes.
    - **Output Rendering**: Text
    
    `ResultMeasures`
    
    - Instructions: Retrieved measures for the filters. This response will contain up to 5000 data points. If this limit is exceeded a message will be set to inform. Measure data is returned on a tree like structure with root level being the Product for which the measures are for, next level is the measure name, and the third level is the promotion record having the measure value
    - Clear the **Filter from Agent Action** checkbox.
    - Select the **Show in conversation** checkbox.
    - **Output Rendering**: Rich Text
9. Click **Finish**.