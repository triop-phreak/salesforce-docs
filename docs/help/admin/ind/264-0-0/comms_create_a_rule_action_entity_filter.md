---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66ea30e11002a51b412815cb3b6222add8c0efc73e147357024ca9c35ffe82c4
title: Create a Rule Action Entity Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_rule_action_entity_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_rule_action_entity_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16813c8efddfb988f3569019fccb0b51a25a6ea7a39aee4cffb2f9c54b9243f0
description: Entity filters filter the orders on which to run. An entity filter consists of one or more conditions that are based on fields or attributes. Entity filters apply those conditions to objects.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Rule Action Entity Filter

Entity filters filter the orders on which to run. An entity filter consists of one or more conditions that are based on fields or attributes. Entity filters apply those conditions to objects.

You build entity filters by dragging elements to visually represent the filter results. You can define entity filters to run for specific dates, or you can leave the dates blank to run the filters on any date (all the time). You can also reuse entity filters.

In this example, Office Internet Solution is not available to customers in Alaska and Hawaii when the selected download speed is less than 100 Mbps.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

To edit entity filters, the DefaultEntityFilterEditFieldset custom setting must be present and include the value Entity\_Filter\_Edit\_Field\_Set. For more information, see [CPQ Configuration Settings Reference](https://help.salesforce.com/s/articleView?id=ind.comms_t_cpq_configuration_settings_reference_148927.htm&type=5&language=en_US) and [Adding CPQ Configuration Setup Settings](https://help.salesforce.com/s/articleView?id=ind.comms_adding_cpq_configuration_setup_custom_settings.htm&language=en_US).

To create a rule action entity filter:

1. Click the Vlocity Entity Filters tab.
2. Click **New**.
    
    ![New Vlocity Entity Filter page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_newentityfilter_akhishipping.png)
3. Enter the following information:
    
    - `Entity Filter Name` is the name for the entity filter, for example, **Alaska Hawaii Download Speed** .
    - `Filter On Object Name` specifies the object on which to run the entity filter, for example, **Order Product <Order Item>** .
    - (Optional) **Attribute Lookup Field Name** defines a field name that contains a JSON attribute string.
    - (Optional) **Valid From** defines the date the filter becomes active. The **Valid From** field must be used with the **Valid Until** field.
    - (Optional) **Valid Until** defines the date the filter becomes inactive. The **Valid Until** field must be used with the **Valid From** field.
    - **Active** specifies if the entity filter is active or inactive.
    - **Type** defines the filter type—**Qualification** or **Evaluation**. . This example uses a qualification entity filter.
    - **Evaluation Criteria** defines the evaluation criteria for evaluation filters. The **Evaluation Criteria** field is required for evaluation filters. The available values are **All**, **Any**, or **None**.
    - **Description** provides a short description for the entity filter.
    - **Formula for Conditions** defines how the filter conditions are connected. If not specified, the conditions are joined by and. The available values are AND, OR, {, }, (, and ), for example, {0} AND ({1} OR {2}).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
        
        Note In the Formula for Conditions field, individual conditions should be wrapped in curly brackets, while multiple conditions should be wrapped in round brackets. The formula for conditions is case-sensitive and only supports uppercase AND and OR operators. For example, if the formula is defined as `{0} AND ({1} OR {2})`, and the results of conditions 0, 1, and 2 are `TRUE`, `FALSE`, and `TRUE`, respectively, then the final result will be evaluated as `TRUE AND (FALSE OR TRUE)`. Here are some example of invalid Formula for Conditions:
        
        - Invalid: `{0} AND {{1} OR {2}}` because the `{1} OR {2}` group is wrapped in curly brackets. The correct format is `{0} AND ({1} OR {2})`.
        - Invalid: `{0} And {1}` because the word "And" is not a supported operator. The correct format is `{0} AND {1}`.
        - Invalid: `{0} Or {1}` because the word "Or" is not supported. The correct format is `{0} OR {1}`.
4. Click **Save**.
5. On the **Vlocity Entity Filter** page, scroll down to the **Entity Filter Conditions** section.
6. Click **Add**.
    
    ![Entity Filter Conditions section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_enrtityfilterconditions.png)
7. From the **Type** picklist, select the appropriate value.
    
    - Use **Attribute** when creating a condition on a JSON attribute.
    - Use **Field** when creating a condition on a field.
    - Use **Filter** when creating a condition on another internal filter.
    
    In this example, there are two types, Field and Attribute.
8. In the **Field/Attribute Name** box, click **Select**.
    
    The **Field or Attribute Selection** dialog box opens. The option you select in the first column may expose more columns. In this example, selecting **Account ID<AccountId>** exposes another column from which you can select **Shipping State/Province**.
    
    ![Field Selection list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_entityfilters_fieldselection.png)
    
    ![Field Selection list with Account ID selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_entityfilters_fieldselection_2columns.png)
9. Select the appropriate fields and click **Save**.
10. From the **Operator** picklist, select the appropriate condition operator. In this example, select **\=** (equal sign) for the states and **in** for the download speed.
    
    ![Operator dropdown in the Entity Filter Conditions section, selected to show all the operators.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_entityfilterconditions_operators.png)
11. In the **Value** box, enter the appropriate value. In this example, enter **AK** when creating the first condition, `HI` when creating the second condition, and `25 Mpbs;50 Mbps;75 Mbps` when creating the third condition.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    The delimiter is a semi-colon (;). Ensure there is no space between the “;” and the next value. The values must exactly match the attribute values as they’re defined on the product.
12. Repeat steps 6 through 11 to define all of the conditions.
13. Click **Save**.
    
    **Entity Filter**
    
    ![Entity filters specify that Account.ShippingState = AK or Account.ShippingState = HI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_entityfilter_akhidownloadspeed.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note In the Formula for Conditions field, individual conditions should be wrapped in curly brackets, while multiple conditions should be wrapped in round brackets. The Formula for Conditions is case-sensitive and only supports uppercase AND and OR operators. For example, if the formula is defined as `{0} AND ({1} OR {2})`, and the results of conditions 0, 1, and 2 are `TRUE`, `FALSE`, and `TRUE`, respectively, then the final result will be evaluated as `TRUE AND (FALSE OR TRUE)`. Here are some example of invalid Formula for Conditions:
    
    - Invalid: `{0} AND {{1} OR {2}}` because the `{1} OR {2}` group is wrapped in curly brackets. The correct format is `{0} AND ({1} OR {2})`.
    - Invalid: `{0} And {1}` because the word "And" is not a supported operator. The correct format is `{0} AND {1}`.
    - Invalid: `{0} Or {1}` because the word "Or" is not supported. The correct format is `{0} OR {1}`.