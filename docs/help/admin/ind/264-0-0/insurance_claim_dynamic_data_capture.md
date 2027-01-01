---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55d836a0ac25885260ddeac18fc8d08068f63a2cc759013c13922328fb68520f
title: Claim Financials Setup and Runtime Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_dynamic_data_capture.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_dynamic_data_capture.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8e8c389b28b59cfcbd5557206efac6d84e568d48c8b9b3ee09e3ae5077b178f
description: Use the configuration-driven framework for Claim Coverage Payment Detail (CCPD) forms to tailor the payment details data capture process as per your business needs. Define both the user interface layout and the underlying calculation logic without requiring custom code. The result is a dynamic system that ensures data is captured accurately and efficiently, adapting automatically to the context of the claim.
products:
  - Insurance
release: "264"
---
# Claim Financials Setup and Runtime Experience

Use the configuration-driven framework for Claim Coverage Payment Detail (CCPD) forms to tailor the payment details data capture process as per your business needs. Define both the user interface layout and the underlying calculation logic without requiring custom code. The result is a dynamic system that ensures data is captured accurately and efficiently, adapting automatically to the context of the claim.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

## The Setup Experience

Admins can design unique data capture experiences for different financial scenarios. The configuration is centered around mapping a specific Policy Coverage Product to a set of UI and business logic rules.

- **Coverage-Specific Layouts:** Configure distinct forms for both Loss and Expense items on a per-policy coverage product basis.
- **Dynamic Field Display:** By associating a coverage product with a designated Field Set, you can dynamically extend the CCPD form to include the precise standard and custom fields required for that context.
- **Custom Calculation Logic:** The framework allows for overriding the predefined calculation logic for adjustments and limits by linking the product to a custom Expression Set or Integration Procedure.

## The Runtime Experience

For the claim adjuster, the administrative configurations translate into a seamless and intuitive workflow where the system handles the complexity internally.

- **Context-Aware Forms:** When an adjuster adds a financial item, the system automatically presents a tailored form layout with fields that are specific to the selected coverage.
- **Automated Logic Application:** The underlying business rules, including any custom adjustment logic and validations defined by the administrator, are applied dynamically in the background.
- **Efficiency and Accuracy:** Eliminate the need for manual intervention, making sure that the correct data is captured accurately and efficiently by using the configuration-driven behavior.