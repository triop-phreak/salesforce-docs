---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e4c18671a3ab9c6c475b89e70b37db421030eabe8856907cfcb2ff2d88311f5
title: Configuring Multi-Language Support for Shared Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configuring_multi_language_support_for_shared_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configuring_multi_language_support_for_shared_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c585f895ded4a3c429c1871454373f261c1ffe450282cfbb6edcbfebf9fc3f4d
description: "You can configure the catalog to support over 25 different languages. Before applying these languages, you must configure the multi-language support feature for your shared catalog:"
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configuring Multi-Language Support for Shared Catalog

You can configure the catalog to support over 25 different languages. Before applying these languages, you must configure the multi-language support feature for your shared catalog:

1. Go to Setup.
2. In the **Quick Find / Search** field, type Picklist Value Sets.
3. Click **Vlocity Locale Code**.
4. Check that an activated language is set as the default, such as **English**.
5. Activate or deactivate values based on required locale codes for translations. Activate the required locale code and deactivate all of the other codes. Set the API Name to the [Salesforce Locale code](https://help.salesforce.com/s/articleView?id=sf.admin_supported_locales.htm&language=en_US).
6. Enable Multi-Language Support for the Shared Catalog so that product data and values that have translations are translated before appearing in the UI. This setting allows product administrators to translate product data, and also allows customer service representatives (CSRs) to view translated data.
    
    - Go to Vlocity CMT Administration.
        
        ![The Vlocity CMT Administration page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cmtadminfall18.png)
    - Click Enable Features.
        
        ![The Enable Features page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cmtadminenablefeatures.png)
    - For Multi-Language Catalog Support, click Enable.
        
        If the feature is disabled, no translations occur and product data and values are displayed as entered.
7. Configure objects and their fields for multi-language support. There's a fixed set of fields for products, promotions, attributes, and picklist configured for translation. For example, if a customer extends the Product2 object to add custom fields, then those custom fields that require translation must be configured as follows:
    
    - Go to Vlocity CMT Administration.
    - Under Custom Settings, click Multi-Language Field Setup.
        
        ![The Multi-Language Field Setup page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cmt_admin_mlfs2.png)
    - Perform any of the following operations:
        
        - Click Add at the bottom of the page to add a record.
        - Click the Edit icon to modify a record.
        - Click the Delete icon to delete a record.
8. Process the objects configured in the previous step:
    
    - Go to Vlocity CMT Administration.
    - Click Multi-Language Support Jobs. The Multi-Language Support Jobs page appears.
        
        ![The Multi-Language Support Jobs​ page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cmt_admin_process_objects.png)
    - Click LOAD DEFAULT FIELDS CONFIGURATIONS. This job loads out of box objects and fields configuration for multi-language support. But it doesn’t remove any data added by users in step 6.
        
        This job must be run by the product admin whenever there’s a change to Multi-Language Field Setup.
        
        The following table lists the out of box data:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d372096e234">
                      <p style="margin-bottom:0;">Object Name</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d372096e240">
                      <p style="margin-bottom:0;">Fields</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d372096e246">
                      <p style="margin-bottom:0;">Description</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">Attribute__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">Value__c</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Default value of an attribute.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">Attribute__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">HelpText__c</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Help text to display more information about the
                        attribute.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">Attribute__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">Description__c</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Short description of an attribute to help identify the purpose
                        of the attribute.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">Attribute__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Name of an attribute. Names are used to identify attributes in
                        search.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">AttributeAssignment__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">Value__c</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Default value of an attribute assigned to an Object
                        Type.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">AttributeAssignment__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">ValueDescription__c</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Display name of the attribute assigned to an Object
                        Type.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">AttributeAssignment__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">ValidValuesData__c</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">This field stores related data into JSON format when you
                        assign picklist or multipicklist attributes to a product from the
                        Product page in Aloha.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">AttributeCategory__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Name of the Attribute Group. Attributes are displayed at
                        runtime by attribute group name.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">Catalog__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">Description__c</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Short description of the Product Catalog. Description helps to
                        identify the purpose of the Product Catalog.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">Catalog__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Name of the product catalog.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">CatalogRelationship__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Name of the nested product catalog.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">EntityFilter__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">FailureMessage__c</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Failure message displayed at runtime by Entity
                        Filter.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">EntityFilterCondition__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">FailureMessage__c</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Failure message displayed at runtime by Entity
                        Filter.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">Picklist__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">Description__c</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Short description of the Picklist. Description helps to
                        identify the purpose of the Picklist.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">Picklist__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Name of the Picklist.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">PicklistValue__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">Value__c</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Code of the Picklist Value.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">PicklistValue__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">TextValue__c</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Value of the Picklist.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">PicklistValue__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">Abbreviation__c</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Abbreviated name of the Picklist value.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">PicklistValue__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Name of the Picklist value.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">PriceList__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">Description__c</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Short description of the Pricelist.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">PriceList__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Name of the Pricelist.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">PriceListEntry__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">DisplayText__c</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Display text of the Pricelist Entry at runtime.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">PriceListEntry__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">DisplayText__c</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Display text of the Pricelist Element at runtime</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">Product2</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">Description</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Short description of the Product.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">Product2</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Name of the Product.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">Promotion__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">Description__c</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Short description of the Promotion.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">Promotion__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Name of the Promotion.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e234 ">
                      <p style="margin-bottom:0;">Rule__c</p>
                    </td>

                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e240 ">
                      <p style="margin-bottom:0;">FailureMessage__c</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e246 ">
                      <p style="margin-bottom:0;">Failure message displayed at runtime by Rules.</p>
                    </td>

                  </tr>
                </tbody>
              </table>
    - Click CREATE TRANSLATION JOB. This job goes through all the configured objects and their fields, collects strings, and populates the StringTranslation Object for translation.
        
        Before starting this job, make sure you have the correct configuration for objects and fields as described in Multi-language Field Setup.
9. From the Multi-Language Support Jobs page, click CREATE CACHE TRANSLATION DATA. This job creates cache data for products and promotions to support search and sort in getProductList and getPromotionList. This job copies data from StringTranslation\_\_c and Product/Promotion objects and fills CachedProduct2Translation\_\_c and CachedPromotionTranslation\_\_c.
    
    The following table is for CachedProduct2Translation\_\_c, which stores translation data for a product:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d372096e885">
                  <p style="margin-bottom:0;">Field API Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d372096e891">
                  <p style="margin-bottom:0;">Datatype</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d372096e897">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e885 ">
                  <p style="margin-bottom:0;">LocaleCode__c</p>
                </td>

                <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e891 ">
                  <p style="margin-bottom:0;">Picklist</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e897 ">
                  <p style="margin-bottom:0;">Possible locale list</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e885 ">
                  <p style="margin-bottom:0;">Product2Id__c</p>
                </td>

                <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e891 ">
                  <p style="margin-bottom:0;">Lookup(Product2)</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e897 ">
                  <p style="margin-bottom:0;">Reference to Product2</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e885 ">
                  <p style="margin-bottom:0;">Product2Name__c</p>
                </td>

                <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e891 ">
                  <p style="margin-bottom:0;">Long TextArea</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e897 ">
                  <p style="margin-bottom:0;">Translated product name</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e885 ">
                  <p style="margin-bottom:0;">Product2Description__c</p>
                </td>

                <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e891 ">
                  <p style="margin-bottom:0;">TextArea</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e897 ">
                  <p style="margin-bottom:0;">Translated product description</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    The following table is for CachedPromotionTranslation\_\_c, which stores translation data for a promotion:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d372096e1008">
                  <p style="margin-bottom:0;">Field API Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d372096e1014">
                  <p style="margin-bottom:0;">Datatype</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d372096e1020">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e1008 ">
                  <p style="margin-bottom:0;">LocaleCode__c</p>
                </td>

                <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e1014 ">
                  <p style="margin-bottom:0;">Picklist</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e1020 ">
                  <p style="margin-bottom:0;">Possible locale list</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e1008 ">
                  <p style="margin-bottom:0;">PromotionId__c</p>
                </td>

                <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e1014 ">
                  <p style="margin-bottom:0;">Lookup(Product2)</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e1020 ">
                  <p style="margin-bottom:0;">Reference to Promotion__c</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e1008 ">
                  <p style="margin-bottom:0;">PromotionName__c</p>
                </td>

                <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e1014 ">
                  <p style="margin-bottom:0;">Text</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e1020 ">
                  <p style="margin-bottom:0;">Translated promotion name</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e1008 ">
                  <p style="margin-bottom:0;">PromotionDescription__c</p>
                </td>

                <td data-label="Datatype" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e1014 ">
                  <p style="margin-bottom:0;">TextArea</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d372096e1020 ">
                  <p style="margin-bottom:0;">Translated promotion description</p>
                </td>

              </tr>
            </tbody>
          </table>
10. Create an Opportunity or Order.
    
    The translated values appear in the CPQ cart, Review Cart Visualforce page (CardFramework), and Assets VF page (CardFramework).
    
    If a string translation is missing for labels in the selected view from Order Cart, ensure the names of the Card States follow the convention CustomViews\_<<label>>. Then, the CPQ service translates the display for each custom label value found in that corresponding org. The labels display if the translations associated with the language are present in the system.