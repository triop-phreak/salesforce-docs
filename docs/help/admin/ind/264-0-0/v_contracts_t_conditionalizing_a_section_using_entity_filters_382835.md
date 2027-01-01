---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9941c069472146a96df0ed00d04ac698864538023b450bbcf21b3bd464c80c0
title: Conditionalizing a Section Using Entity Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_conditionalizing_a_section_using_entity_filters_382835.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_conditionalizing_a_section_using_entity_filters_382835.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83701b5a57589d76e38b010fdfa31e80da6cc642b63c19db34e9a21c358c559e
description: You can include a Vlocity Web Template section in a contract only if certain criteria are met using entity filters. The entity filter operates on the Contract Line Item object.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Conditionalizing a Section Using Entity Filters

You can include a Vlocity Web Template section in a contract only if certain criteria are met using entity filters. The entity filter operates on the Contract Line Item object.

You can use entity filters to create conditional contract document sections. For example, you can show a section only if the entity filter conditions match, such as showing a clause only for customers who are in California. You can use only one entity filter per contract document section.

Advanced conditions use entity filters to specify the conditions in which a section should appear in a contract document. The entity filter operates on the Contract Line Item object. You can use any field in the Contract Line Item object or its parent object to build a condition. If the condition is true, then the section appears in the contract document. If the condition is false, then the section does not appear in the contract document.

For example, you can display an embedded template section if the product family contains “Wireless” and the Contract Total Price > 50000 and Tariff Flag = False.

To conditionalize a section using entity filters:

1. In the Document Template Designer, click **Use Advanced Entity Filters**.
    
    ![Use Advanced Entity Filters is a blue link at the top right of screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplatedesigner_useadvancedentityfilters.jpg)
2. To use a previously defined entity filter, from the **Select Existing Entity Filter** list, select the entity filter to use.
    
    ![Enter a filter name to create a new entity filter on the left of the screen and a blue button in center to create filter. Select existing filter on right side of screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplatedesigner_entityfilter.jpg)
3. To create a new entity filter, enter the **Entity Filter Name**.
4. Click **Create Filter**.
    
    ![Create filter screen . Enter filter name on left, Entity filter formula on right. Red button to remove entity filter. Bottom blue buttons are Add, Save and Delete from left to right.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplatedesigner_createentityfilter.jpg)
5. Click **Add**.
6. From the **Type** picklist, select the appropriate value.
    
    - Use **Attribute** when creating a condition on a JSON attribute.
    - Use **Field** when creating a condition on a field.
    - Use **Filter** when creating a condition on another internal filter.
7. In the **Field/Attribute/Related Object** field, click **Select**.
    
    The **Field or Attribute Selection** dialog box opens. The option you select in the first column may expose more columns. For example, in this procedure, selecting the **Billing Account <vlocity\_cmt\_BillingAccountId\_\_c>** field exposes another column from which you can select **Billing State/Province<BillingState>**.
    
    ![Field Selection screen. Left column is field names. Depending on choice in left column, right column may populate. Right column expands to more specific names related to left column. Blue save button on bottom right, followed by yellow cancel button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_fieldselectiondialog_contracts.jpg)
8. Select the appropriate options and click **Save**.
9. From the **Operator** picklist, select the appropriate condition operator. In this example, select **\=** (equal sign) for the state.
    
    ![Entity formula screen. One formula partially entered. Columns are Index, Type, Field Type, Field/Attribute/Related Object and then Select Operator. Picture shows available operators consisting of symbols and then words such as contains all and of type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplatedesigner_entityfilter_operators.jpg)
10. In **Value** , enter the appropriate value.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    The delimiter is a semi-colon (;). Ensure there is no space between the “;” and the next value. The values must exactly match the attribute values as they’re defined on the product.
11. Repeat steps 5 through 10 to define all of the conditions.
12. Click **Save**.
13. Click **Edit Section**, located in the upper right corner of the window.
    
    ![Entity filters screen. Entity Filters on which this section is conditionally based: and underneath that the ContractLineItem custom field equals RMCS Agreement - Charges is highlighted in red.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplate_designer_entityfiltercomplete.jpg)