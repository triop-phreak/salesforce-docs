---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13a0c461bc564f8220d626a045d9f00a8bd87207db8ce251ac04f1cafdd1151a
title: Configure Accruals in TPM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_configure_accruals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_configure_accruals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 879852b0fe71140f0f2ad7bbfc812d8d24fb75358768bff913dffe2b7ef73750
description: If you’re using TPM accrual engine, configure Sales org, and promotion, tactic, and claim templates after setting up your org and enabling the accruals engine.
products:
  - Consumer Goods
release: "264"
---
# Configure Accruals in TPM

If you’re using TPM accrual engine, configure Sales org, and promotion, tactic, and claim templates after setting up your org and enabling the accruals engine.

- **[Deploy the TPM Accruals Data Kit](https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_deploy_data_kit.htm&release=264.0.0&type=5)**  
    Deploy the TPM accruals data kit to install the required data streams, models, and transformations in Data Cloud.
- **[Update the TPM Accruals Data Kit After a Package Upgrade](https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_data_kit_update.htm&release=264.0.0&type=5)**  
    Update the TPM Accruals Data Kit after a Consumer Goods Cloud package upgrade so Data Cloud picks up new source fields, data streams, and transforms.
- **[Configure Accruals for a Sales Org](https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_configure_sales_org.htm&release=264.0.0&type=5)**  
    Activate accruals for each sales organization individually. You can configure the specific fields that control how accruals are processed.
- **[Configure Templates for Accruals](https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_configure_templates.htm&release=264.0.0&type=5)**  
    Enable accruals in your promotion, tactic, and claim templates so that their associated promotions, tactics, and claims are eligible for accrual calculations.
- **[Accrual Review Phases for Promotions](https://help.salesforce.com/s/articleView?id=ind.tpm_accrual_review_phases_promotion.htm&release=264.0.0&type=5)**  
    During review phases, accruals continue using the last approved rule values while teams update promotions. After an approver approves the changes and the promotion returns to an eligible phase, the next completed accrual cycle applies the updated rule values.
- **[Example: Accrual Rule Time Granularity](https://help.salesforce.com/s/articleView?id=ind.tpm_accrual_rule_time_granularity.htm&release=264.0.0&type=5)**  
    Understand how the system distributes accrual amounts when you select Total or Period as the accrual rule time granularity for a tactic.
- **[Accruals in Funds](https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_funds.htm&release=264.0.0&type=5)**  
    By using this feature, you can see the liabilities accrued for every tactic in the Funds section of the promotion. The engine updates the Liabilities field on tactics and tactic funds with accruals calculated.
- **[Set Up Reporting](https://help.salesforce.com/s/articleView?id=ind.tpm_task_accruals_prepare_reports.htm&release=264.0.0&type=5)**  
    Configure data governance and data mapping so you can report on accrual data.
- **[Schedule Accruals](https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_schedule.htm&release=264.0.0&type=5)**  
    To trigger the accrual calculation process chain, schedule the Accrual Process Chain class.