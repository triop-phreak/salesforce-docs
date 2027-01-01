---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 728cf9e8a51650fe8ca456299b4aaf506ac96f5a327eb1a5b6c07d4e42173f0e
title: TPM Agent Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_create_agent_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_agent_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d817bb4cb96060643801874556e8bf59cd6a5ebc84ef7bd4decf4c4fd1f1b4a
description: An agent uses a large language model to choose its actions. Configure the inputs and outputs of each action to control the information it uses and returns.
products:
  - Consumer Goods
release: "264"
---
# TPM Agent Actions

An agent uses a large language model to choose its actions. Configure the inputs and outputs of each action to control the information it uses and returns.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important Set up all agent actions before using the KAM Agent.

Configure inputs to specify the information required to complete an action.

Configure outputs to define the action's result and what the agent returns to the user.

1. **[Create the Read User Sales Organization Action](https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_read_sales_org.htm&release=264.0.0&type=5)**  
    Create a custom action that helps the agent identify the user's sales organization. This information gives the TPM agent context to get the right data.
2. **[Create the Execute Promotion BO API Workflow Action](https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_exec_promo_api.htm&release=264.0.0&type=5)**  
    Create a custom action that runs a promotion business object (BO) API workflow. This action lets the agent update a promotion record for the user.
3. **[Create the Retrieve Account Measures Action](https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_get_acct_meas.htm&release=264.0.0&type=5)**  
    Create a custom agent action so the KAM Agent can retrieve account performance measures, filtered by business year and products.
4. **[Create the Read Account Available Measures Action](https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_read_avl_meas.htm&release=264.0.0&type=5)**  
    Create a custom action that returns a list of all measures for an account. The TPM agent uses the list to know what measures it can request.
5. **[Create the Read Promotions Available Measures Action](https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_read_proms_meas.htm&release=264.0.0&type=5)**  
    Create a custom action that returns a list of all measures for promotions. The agent uses this list to know which measures it can request when analyzing promotions.
6. **[Create the Get Business Year Timeframe Action](https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_get_biz_yr_tf.htm&release=264.0.0&type=5)**  
    Create a custom action that returns the start and end dates for a business year. This action helps the agent filter data within the right timeframe.
7. **[Create the Retrieve Managed Accounts With Read Access Action](https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_get_accts_read.htm&release=264.0.0&type=5)**  
    Create a custom action that returns a list of accounts the user can read. This lets the agent work with accounts the user can see.
8. **[Create the Retrieve Managed Accounts With Read and Write Access Action](https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_get_accts_read_write.htm&release=264.0.0&type=5)**  
    Create a custom action that returns a list of accounts the user has both read and write access to. This action lets the agent work with accounts the user has the correct permissions to modify.
9. **[Create the Get Products Action](https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_get_products.htm&release=264.0.0&type=5)**  
    Create a custom action that gets product records. The agent can filter information by products or product levels.
10. **[Create the Get Promotion BO API Workflow Input Schema Action](https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_get_api_schema.htm&release=264.0.0&type=5)**  
    Create a custom action that gets the required structure (schema) for a promotion business object (BO) API workflow.
11. **[Create the Retrieve Promotion Measures Action](https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_get_promo_meas.htm&release=264.0.0&type=5)**  
    Create a custom action that gets all measures for a promotion across its products. This lets the agent give performance data for a promotion.
12. **[Create the Retrieve Promotions Measures Action](https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_get_promos_meas.htm&release=264.0.0&type=5)**  
    Create a custom action that gets all measures for promotions associated with a specific account. This action allows the agent to filter data based on products, product levels, and other criteria to answer user questions about promotion performance.
13. **[Create the Validate TPM Account Action](https://help.salesforce.com/s/articleView?id=ind.tpm_task_action_validate_acct.htm&release=264.0.0&type=5)**  
    Create a custom action that validates if the user has access for a specific Trade Promotion Management (TPM) account. This action makes sure the agent only works on authorized records.