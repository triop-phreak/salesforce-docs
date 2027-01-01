---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50383e04405da28c5bfd4246509f025437820038780f5e266c0078578b385787
title: Accruals in Funds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_accruals_funds.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_funds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3cab1bb09a552b26278ef519d063362077d0dd400b07824388263fb685f1cf7
description: By using this feature, you can see the liabilities accrued for every tactic in the Funds section of the promotion. The engine updates the Liabilities field on tactics and tactic funds with accruals calculated.
products:
  - Consumer Goods
release: "264"
---
# Accruals in Funds

By using this feature, you can see the liabilities accrued for every tactic in the Funds section of the promotion. The engine updates the Liabilities field on tactics and tactic funds with accruals calculated.

You can see the liabilities in the Tactic Fund card of a promotion. If you enable this feature, the Liabilities field of tactic and tactic fund aren't updated by KPI maps.

After a promotion is closed, accruals for the tactics aren’t updated anymore. The next accrual run updates the final liabilities and sets the Final Liability-Updated field of the tactic. Subsequent accrual runs don't pick the promotion for liability update.

For auto-determined funds, only one fund type is linked to a tactic. For example, if you plan a promotion tactic with two categories, there can only be one fund associated with a product related to the category. The accrual output records for all products in the category are aggregated as liability for the category tactic fund. Total liabilities from all tactic funds are aggregated as tactic liability. All these values are stored in the Promotion Tactic Accrual and Promotion Tactic Fund Accrual data lake objects (DLOs) on Data Cloud. These values are updated to Salesforce liability fields by using the data actions: Promotion Tactic Accrual DA and Promotion Tactic Fund Accrual DA.

For manual funds, liabilities from all products are aggregated as tactic-liability. All these values are stored in the Promotion Tactic Accrual and Promotion Tactic Fund Accrual DLOs on Data Cloud. Tactic-liability values are updated in Salesforce by using the Promotion Tactic Accrual DA data action. Based on the Funding % field of tactic fund, the liability is distributed among the tactic funds.

- **[Include Accruals in Funds](https://help.salesforce.com/s/articleView?id=ind.tpm_include_accruals_funds.htm&release=264.0.0&type=5)**  
    Configure tactic templates to see the liabilities accrued in the Tactic Fund card of a promotion.