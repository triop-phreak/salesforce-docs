---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a841241d4283131deae3c8f970f0f30d922a8c5fef84b49089005c4cc4b1f34d
title: Trade Promotion Management Accrual Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_la.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_la.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c18ea63a1b34cb00640435ab4b47bc9fe55dcd621a6e46074cabd967049723e
description: Accrue and settle trade promotion liabilities as they're incurred, rather than when claims arrive, so expenses match the revenue and volume they generate in the same period.
products:
  - Consumer Goods
release: "264"
---
# Trade Promotion Management Accrual Engine

Accrue and settle trade promotion liabilities as they're incurred, rather than when claims arrive, so expenses match the revenue and volume they generate in the same period.

An anticipated expense is accrued when the promotion runs because claims can be submitted weeks or months later.

This makes sure that expenses are matched to the revenue and volume they generate in the same financial period, providing a more accurate view of your accounts.

## Accruals Process in Trade Promotion Management

 
| Step | Description |
| --- | --- |
| Plan and approve the promotion. | Promotions are created by using standardized templates that include predefined accrual rules and closure settings configured by the admin. After it is finalized, the promotion is submitted for approval. |
| Accrue the liability, which Salesforce calculates after approval. | After the promotion is approved, a scheduled process initiates calculations for accruals in Data Cloud by using the logic defined in the tactic template. |
| Prepare accruals data for financial reporting | Data Cloud calculates the accrual data. Extract this data and load it into your financial systems for accounting and reporting. |
| Receive and settle customer claims against accrued amounts. | Customer claims are received against the accrued amounts. Admins can enforce overspend checks to make sure that claims don’t exceed predefined amounts. |
| Adjust accruals data based on claims or user changes. | The system adjusts accruals based on settled claims or manual adjustments and updates. |
| Close the promotion and finalize accruals. | The promotion is closed either manually by a user or automatically based on template settings. Closing the promotion sets the final balance to zero. |

- **[Post Upgrade Steps](https://help.salesforce.com/s/articleView?id=ind.tpm_postupgradesteps_LA.htm&release=264.0.0&type=5)**  
    If you’re using the accrual engine with Trade Promotion Management starting Winter ’26, manually configure the page layouts for sales organization and promotion, tactic, and claim templates.
- **[TPM Accrual Data Kit](https://help.salesforce.com/s/articleView?id=ind.tpm_accrual_data_kit.htm&release=264.0.0&type=5)**  
    This data kit integrates the generic accrual engine with TPM data.
- **[Configure Accruals in TPM](https://help.salesforce.com/s/articleView?id=ind.tpm_configure_accruals.htm&release=264.0.0&type=5)**  
    If you’re using TPM accrual engine, configure Sales org, and promotion, tactic, and claim templates after setting up your org and enabling the accruals engine.
- **[Show Calculated Accruals in Promotion P&Ls](https://help.salesforce.com/s/articleView?id=ind.tpm_accrual_calc_promo_pl.htm&release=264.0.0&type=5)**  
    Show a promotion’s accrued amounts next to its planned spend in the promotion P&L. A Data Cloud Read KPI fetches accrual values from the Accrual Output Decorated data lake object and shows them per tactic, product, and period.
- **[Claim Overspent Check Process](https://help.salesforce.com/s/articleView?id=ind.tpm_claim_overspend_check_process.htm&release=264.0.0&type=5)**  
    The claim overspent check prevents scenarios where the amount paid for a tactic surpasses the accrued amount. This validation helps make sure that claims don't exceed the amount earned through promotional activities.
- **[Close a Promotion](https://help.salesforce.com/s/articleView?id=ind.tpm_close_promotion.htm&release=264.0.0&type=5)**  
    Closing a promotion, manually or through a scheduled batch, finalizes accrual calculations, locks the promotion and its related records, and attaches a KPI Definitions snapshot to the record.