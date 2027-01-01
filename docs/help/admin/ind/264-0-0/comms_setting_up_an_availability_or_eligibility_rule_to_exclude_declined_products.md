---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 645b1803f10fa214a23e0b5afdf51c4f47465e707a6d5da9d362897c6d8624e3
title: Setting Up an Availability or Eligibility Rule to Exclude Declined Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_setting_up_an_availability_or_eligibility_rule_to_exclude_declined_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_setting_up_an_availability_or_eligibility_rule_to_exclude_declined_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a9d609063f1e7efe687442928672aebe0b4092c3f228cfd5d37f61ea8b241b7
description: This topic provides an example of how to configure an availability or eligibility rule where all products that have been declined as part of the account offers within the last 12 months are excluded from the product list. Eligibility and availability rules must be created against the Header object (Opportunity, Quote , Order). This example is based on the Opportunity object.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Setting Up an Availability or Eligibility Rule to Exclude Declined Products

This topic provides an example of how to configure an availability or eligibility rule where all products that have been declined as part of the account offers within the last 12 months are excluded from the product list. Eligibility and availability rules must be created against the Header object (Opportunity, Quote , Order). This example is based on the Opportunity object.

![Eligibilty Rule](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/comms_eligibility_and_availability_ruless_documentation.png)

To configure the rule, you must create one rule action and one rule variable. The rule variable will collect the declined product IDs from the account offers object related to the account. This variable will then be used within the entity filter associated with the rule action in order to exclude the correct products. Advanced eligibility and availability rules in Configure, Price, Quote (CPQ) must be created on header objects (e.g., Opportunity, Quote, or Order). These rules do not work with non-header objects like QuoteMember or custom objects. If your setup involves non-header objects such as QuoteMember, the context rules will not apply as expected.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note Advanced eligibility and availability rules in Configure, Price, Quote (CPQ) must be created on header objects (e.g., Opportunity, Quote, or Order). These rules do not work with non-header objects like QuoteMember or custom objects. If your setup involves non-header objects such as QuoteMember, the context rules will not apply as expected.

For Availability or Eligibility rules, Group filters (left side) must be defined on the header object—such as a Quote, Order, or Opportunity—while Action filters (right side) must be defined on the Product2 object.

Configuring the rule involves the following tasks:

1. [Create the Exclude Offering Procedure](https://help.salesforce.com/s/articleView?id=ind.comms_setting_up_an_availability_or_eligibility_rule_to_exclude_declined_products.htm&release=264.0.0&type=5 "The offering procedure defines an exclusion type.")
2. [Create the Decline Account Offers Entity Filter](https://help.salesforce.com/s/articleView?id=ind.comms_setting_up_an_availability_or_eligibility_rule_to_exclude_declined_products.htm&release=264.0.0&type=5 "The entity filter is used to collect the product ids from the AccountOffer__c object based on the specified criteria. In this case, declined offers within the past 12 months.")
3. [Create the Filter Excluded Products Entity Filter](https://help.salesforce.com/s/articleView?id=ind.comms_setting_up_an_availability_or_eligibility_rule_to_exclude_declined_products.htm&release=264.0.0&type=5 "The entity filter is used to qualify products against the previously collected variable declinedProductIds. Please note the reference to the variable in the filter condition.")
4. [Create the declinedProductIds Rule Variable](https://help.salesforce.com/s/articleView?id=ind.comms_setting_up_an_availability_or_eligibility_rule_to_exclude_declined_products.htm&release=264.0.0&type=5 "The rule variable defines how to populate the variable.")

## Create the Exclude Offering Procedure

The offering procedure defines an exclusion type.

![Image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/aloha_rule_example2.png)

## Create the Decline Account Offers Entity Filter

The entity filter is used to collect the product ids from the AccountOffer\_\_c object based on the specified criteria. In this case, declined offers within the past 12 months.

![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/aloha_rule_example3.png)

## Create the Filter Excluded Products Entity Filter

The entity filter is used to qualify products against the previously collected variable declinedProductIds. Please note the reference to the variable in the filter condition.

![Filter Excluded Products](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/aloha_rule_example4.png)

## Create the declinedProductIds Rule Variable

The rule variable defines how to populate the variable.

- **Variable Name**: Name of the variable. This name will be used to reference the variable in the entity filter conditions.
- **Rule**: Lookup to the associate rule
- **Type**: Type of variable
- **Object Path**: Comma-delimited value describing the path to the list of objects to use in populating the variable. The Object Path consists of three comma-delimited values. The sample AccountId,vlocity\_cmt\_\_AccountOffer\_\_c,vlocity\_cmt\_\_AccountId\_\_c describes the path to the account offers related list from the opportunity object.
    
    - `AccountId` defines the field holding the ID of the header object
    - `vlocity_cmt__AccountOffer__c` defines the API object Name of the related list object
    - `vlocity_cmt__AccountId__c` defines the lookup field from the related list object to the header object, so effectively this value translates to:
        
        ```
        
                                                           SELECT allFields FROM vlocity_cmt__AccountOffer__c WHERE vlocity_cmt__AccountId__c =: 'value in field AccountId'
                                                        
        ```
- **Entity Filter**: The filter used to qualify the objects populating the variable
- **Field Name to Assign**: the field used to populate the variable. It defines that **vlocity\_cmt\_\_ProductId\_\_c** is extracted from the related list and added the variable.

![Declined Product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/aloha_rule_example5.png)