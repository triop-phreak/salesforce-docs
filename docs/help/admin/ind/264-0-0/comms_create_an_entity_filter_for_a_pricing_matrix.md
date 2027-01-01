---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcf2194b0e2401684fdc0a221412e63c04ee07ea8303432be4bb71bc707d33e3
title: Create an Entity Filter for a Pricing Matrix
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_an_entity_filter_for_a_pricing_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_an_entity_filter_for_a_pricing_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48804310d6175b6d35664ee846dc20551a37d849de874db69c74ddf5147353c6
description: When creating a pricing matrix, you must create a rule action entity filter that invokes the pricing flow under specific conditions. In this example, the rule action entity filter specifies that quantities correspond to pricing actions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create an Entity Filter for a Pricing Matrix

When creating a pricing matrix, you must create a rule action entity filter that invokes the pricing flow under specific conditions. In this example, the rule action entity filter specifies that quantities correspond to pricing actions.

Before You Begin

[Create a Calculation Procedure for a Pricing Matrix](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_calculation_procedure_for_a_pricing_matrix.htm&release=264.0.0&type=5 "To create a pricing matrix, you must create a declarative calculation procedure.")

For more information about entity filters, see [Entity Filters Overview](https://help.salesforce.com/s/articleView?id=ind.comms_entity_filters_overview.htm&language=en_US).

1. Click the **Vlocity Entity Filters** tab.
2. Click **New**.
    
    ![Vlocity Entity Filters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_entityfilter_pricingmatrix.jpg)
3. Enter the following information:
    
    - `Entity Filter Name` is the name for the entity filter, for example, **ForPricingCalculation**.
    - **Active** specifies if the entity filter is active or inactive.
    - `Filter On Object Name` specifies the object on which to run the entity filter, in this example, **OrderProduct<OrderItem>**.
    - In **Formula For Conditions**, enter {0} OR {1} OR {2}.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
        
        Note In the Formula for Conditions field, individual conditions should be wrapped in curly brackets, while multiple conditions should be wrapped in round brackets. The Formula for Conditions is case-sensitive and only supports uppercase AND and OR operators. For example, if the formula is defined as `{0} AND ({1} OR {2})`, and the results of conditions 0, 1, and 2 are `TRUE`, `FALSE`, and `TRUE`, respectively, then the final result will be evaluated as `TRUE AND (FALSE OR TRUE)`. Here are some example of invalid Formula for Conditions:
        
        - Invalid: `{0} AND {{1} OR {2}}` because the `{1} OR {2}` group is wrapped in curly brackets. The correct format is `{0} AND ({1} OR {2})`.
        - Invalid: `{0} And {1}` because the word "And" is not a supported operator. The correct format is `{0} AND {1}`.
        - Invalid: `{0} Or {1}` because the word "Or" is not supported. The correct format is `{0} OR {1}`.
    - From the **Type** picklist, select **Qualification** .
4. Click **Save**.
5. On the Vlocity Entity Filter page, scroll down to the **Entity Filter Conditions** section.
6. Click **Add**.
    
    ![Entity Filter Conditions section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_enrtityfilterconditions.png)
7. From the **Type** picklist, select **Field**.
8. In the **Field/Attribute Name** box, click **Select**.
    
    The **Field or Attribute Selection** dialog box opens.
    
    ![Field Selection list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_entityfilters_fieldselection.png)
9. Select **Quantity** and click **Save**.
10. From the **Operator/Field** picklist, select **\=**.
11. In the **Value** box, enter 5.
12. Repeat steps 6 through 11 to add two more conditions, using the values 10 and 15.
    
    ![Enter Filter Conditions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_entityfilterconditions_pricingmatrix.jpg)
13. Click **Save**.

[Create a Rule for a Pricing Matrix](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_rule_for_a_pricing_matrix.htm&release=264.0.0&type=5 "When using a pricing matrix, you must create a rule that invokes the rule action entity filter. The rule connects the calculation procedure and entity filter.")