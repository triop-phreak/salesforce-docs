---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 007802faf02f9f4d0c928129b6aa4835df887c6c924ebf43e77f5e214d550c1a
title: Configure Agent Context Variables, Filters, and Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_configure_agent_context.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_configure_agent_context.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1119d5bed4cd942df0484e6e420def7de9470e0f19b8d277752865e093c68811
description: To ensure the agent acts consistently, set up its context variables, filters, and map them to the appropriate actions within each topic.
products:
  - Consumer Goods
release: "264"
---
# Configure Agent Context Variables, Filters, and Mappings

To ensure the agent acts consistently, set up its context variables, filters, and map them to the appropriate actions within each topic.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76467e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76467e72 ">To configure agent context and filters</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76467e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

In the Agentforce Builder interface, begin by selecting the agent you created.

1. From **Setup**, in the **Quick Find** box, enter Agentforce Agents, and then select **Agentforce Agents**.
2. Select **TPM KAM Agent**.
3. Click **Open in Builder**.
4. Create the Agent Context Variables.
    1. In the Agentforce Builder, on the left sidebar, click **Context**.
    2. For each variable in the following table, click **New Variable**, fill in the properties, and click **Save**. For all variables, select **Allow value to be set by API** and **Allow LLM to use value**.
        
        | Name / API Name | Data Type | Description |
        | --- | --- | --- |
        | TPMContextAccountId | Text | Account Id to use on TPM Context |
        | TPMContextAccountReadAccess | Boolean | If true, user has read access to the current context account |
        | TPMContextAccountReadWriteAccess | Boolean | If true, user has read and write access to the current context account |
        | TPMSalesOrg | Text | Sales Organization value of the current user |
5. Create the Agent Filters.
    1. Navigate to the **Filters** tab.
    2. For each filter, click **New**, fill in the properties, and click **Save**.
        
         
        | Filter Name / API Name | Conditions |
        | --- | --- |
        | TPMAccountHasReadAccess | TPMContextAccountId Is Not Empty AND TPMContextAccountReadAccess Equals true |
        | TPMSalesOrgLoaded | TPMSalesOrg Is Not Empty |
6. Configure filters and mappings for the TPM Measures Account topic.
    1. Click the topic name, then click the **This Topic’s Actions** tab.
    2. For the **Validate TPM Account** action, map the outputs:
        
        - Map the Output AccountId variable to TPMContextAccountId.
        - Map the Output HasReadAccess variable to TPMContextAccountReadAccess.
        - Map the Output HasReadWriteAccess variable to TPMContextAccountReadWriteAccess.
    3. For the **Retrieve Account Measures** action, apply a filter and map the input:
        
        - Click the Filter icon and add the TPMAccountHasReadAccess filter.
        - Map the Input AccountId variable to TPMContextAccountId.
7. Configure filters and mappings for the TPM Measures Promotion topic.
    1. Click the topic name, then click the **This Topic’s Actions** tab.
    2. For the **Read User Sales Organization** action, map the output:
        
        - Map the Output SalesOrg variable to TPMSalesOrg.
    3. For the **QueryRecords** action, apply a filter:
        
        - Click the Filter icon and add the TPMSalesOrgLoaded filter.
8. Configure filters and mappings for the TPM Measures Promotions topic.
    1. Click the topic name, then click the **This Topic’s Actions** tab.
    2. For the **Validate TPM Account** action, map the outputs:
        
        - Map the Output AccountId variable to TPMContextAccountId.
        - Map the Output HasReadAccess variable to TPMContextAccountReadAccess.
        - Map the Output HasReadWriteAccess variable to TPMContextAccountReadWriteAccess.
    3. For the **Read User Sales Organization** action, map the output:
        
        - Map the Output SalesOrg variable to TPMSalesOrg.
    4. For the **Retrieve Promotions Measures** action, apply a filter and map the input:
        
        - Click the Filter icon and add the TPMAccountHasReadAccess filter.
        - Map the Input AccountId variable to TPMContextAccountId.
    5. For the **QueryRecords** action, apply the TPMSalesOrgLoaded filter.
9. Configure filters for the TPM BOAPI Promotion topic.
    1. Click the topic name, then click the **This Topic’s Actions** tab.
    2. For the **Read User Sales Organization** action, map the SalesOrg output to TPMSalesOrg.
    3. For the **QueryRecords** action, apply the TPMSalesOrgLoaded filter.