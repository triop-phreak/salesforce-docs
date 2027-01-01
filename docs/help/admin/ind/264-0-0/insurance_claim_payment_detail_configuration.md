---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 831ed8fec92d411ac75a520fce8b92b45f9c8b36db4f84c4b12bfab449526791
title: Customize Data Entry and Calculations for Claim Coverage Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_payment_detail_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_payment_detail_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd5bde91ef9dda54f1c74858d2d60fc13f9e8e2fb027ce6edc29514e7b8faa44
description: Configure the fields that a claim adjuster fills to add a loss or expense item for a claim coverage. Use the fields in your custom Expression Sets or Integration Procedures to calculate the adjusted claim amount and process limits with contextual data.
products:
  - Insurance
release: "264"
---
# Customize Data Entry and Calculations for Claim Coverage Payments

Configure the fields that a claim adjuster fills to add a loss or expense item for a claim coverage. Use the fields in your custom Expression Sets or Integration Procedures to calculate the adjusted claim amount and process limits with contextual data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

The payment detail configuration is a mapping that links a specific coverage product to a custom user interface or custom logic.

- **Field Sets:** You can create custom Field Sets on the Claim Coverage Payment Detail (CCPD) object. By configuring a product to a field set, define both the fields that appear in the data entry form and the contextual data that's available to your calculation logic. See [Contextual Data in Custom Calculations](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_contextual_data_in_custom_calculations.htm&release=264.0.0&type=5 "When you configure a field set for a coverage product, fields from the field set become available in your custom expression set or Integration Procedure. Use the fields for context-aware adjustment calculations and limit processing.").
- **Expression Sets and Integration Procedures:** For more advanced scenarios involving Loss Items, you can configure an Expression Set or Integration Procedure to override the default system logic for calculating adjusted amounts or processing limits.
- **Loss and Expense Mapping:** The configuration is separate for Loss and Expense items. Expense item mapping typically requires only a Field Set as complex calculation overrides are less common.

- **[Contextual Data in Custom Calculations](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_contextual_data_in_custom_calculations.htm&release=264.0.0&type=5)**  
    When you configure a field set for a coverage product, fields from the field set become available in your custom expression set or Integration Procedure. Use the fields for context-aware adjustment calculations and limit processing.
- **[Create Field Sets](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_create_fld_set.htm&release=264.0.0&type=5)**  
    Salesforce has a drag-and-drop WYSIWYG tool for creating field sets.
- **[Configure Payment Detail for Claims Financials](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_configure_payment_detail.htm&release=264.0.0&type=5)**  
    Customize the Claim Coverage Payment Detail (CCDP) intake form and override default calculations.