---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 257272e7cb483eb361dfda5b03baa67d039763973ed7f0bd390003804d65f2ee
title: Use Advanced Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ac_useadvancedsearch.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_useadvancedsearch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13fe0a8f0c42d850edd105a263e1be037fa157b41096189db4603e35e54092cb
description: Advanced search is a database search that allows for a more detailed search than the standard text-based quick search. Quick search searches predefined fields of the list items and compares their values to the search term, whereas, an advanced search helps define search operators and values. This feature enables the user to search for values greater than a given value or different from a given value.
products:
  - Consumer Goods
release: "264"
---
# Use Advanced Search

Advanced search is a database search that allows for a more detailed search than the standard text-based quick search. Quick search searches predefined fields of the list items and compares their values to the search term, whereas, an advanced search helps define search operators and values. This feature enables the user to search for values greater than a given value or different from a given value.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

1. Define at least one AdvancedSearchObject on the list object you want to filter.
    
    Make sure that the profileId for the AdvancedSearchAttributes is set to Default.
2. Define one or more AdvancedSearchAttribute objects.
3. If you want, define default values or default operators for your search attributes.
4. When using the list in a UI, make sure it’s searchable.
5. To support advanced search, design your list's data source:
    
    - In modeled data sources, add conditions for each advanced search attribute.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)
        
        Note Don’t use the ISO date handling macros around leftSideValue or rightSideValue. The framework takes care to convert the date properly.
        
        - ![code sample](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/acsfn2.png)
    - In external or version 1.0 data sources, include checks for each advanced search property, and then add these details:
        - ![code sample](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/acsfn4.png)
6. To support favorites handling, include this action in your start application process contract after the user has been loaded.
    
    ![code sample](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/acsfn5.png)
7. In the load method of your list object, set the AdvancedSearchObject by calling this.addAsoInformation({asoName: <NameOfTheASOYouWantToUse}).
    
    This method is asynchronous.
    
    - When a lookup is defined as a parameter type:
        - The lookup process must show the user a list of possible values. The itemSelected event must be used to pass the information about the selected value to the calling process.
        - The lookup process must return the necessary load parameters for the actual LU object.
        - The return values of the lookup process are used as parameters in the data source of the LU. Therefore, the names must match.
    - When you reload the LO from the business logic, the advanced search is executed again and filters the list correctly.
    - When you change one item and save only this item, the advanced search isn’t executed again. The changed item remains in the list even if it doesn’t match the advanced search.