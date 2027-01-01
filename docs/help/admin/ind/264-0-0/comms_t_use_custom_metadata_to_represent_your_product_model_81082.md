---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0080b9b7701b762991df57d094b78264c16760d178837a5f0f961b1658b09da3
title: Use Custom Metadata to Represent Your Product Model (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_use_custom_metadata_to_represent_your_product_model_81082.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_use_custom_metadata_to_represent_your_product_model_81082.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afba6df247e66ed4c3f7fce41d24af2d114e2cb68cb70d88825f61f1590e8c7d
description: Using the abstraction framework requires you to accurately represent your product model by providing custom metadata in the format the framework expects. Here are a few examples of how a product and an attribute can be represented using custom metadata.
products:
  - Communications
release: "264"
---
# Use Custom Metadata to Represent Your Product Model (Managed Package)

Using the abstraction framework requires you to accurately represent your product model by providing custom metadata in the format the framework expects. Here are a few examples of how a product and an attribute can be represented using custom metadata.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note

The following examples are purely illustrative. The product codes, integration keys, workflow names, and other details that you see in your org might not match the examples described here.

## Entering Custom Metadata for a Product

This example shows how you can represent a product with the TargetEntityContext of Child using custom metadata.

The target is a product, SIMCARD, which is a child of the RootChild product PS\_DEFAULT\_MOBILE. The RootChild product is a child of the root offer, PLAN. In a different product model, or for a different product in this product model, the target product could be nested a level or two deeper. The way you would construct the custom metadata for such products would be similar to the way you construct the custom metadata for this product, as follows:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e72">
              <p style="margin-bottom:0;">IntegrationKey</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e78">
              <p style="margin-bottom:0;">Flow</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e84">
              <p style="margin-bottom:0;">Target</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e90">
              <p style="margin-bottom:0;">TargetType</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e96">
              <p style="margin-bottom:0;">TargetEntity</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e103">
              <p style="margin-bottom:0;">TargetEntityContext</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e109">
              <p style="margin-bottom:0;">ParentEntity</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e115">
              <p style="margin-bottom:0;">ParentEntityContext</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="IntegrationKey" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e72 ">
              <p style="margin-bottom:0;">VPL_RAS_OFFERING_SIM_CARD</p>
            </td>

            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e78 ">
              <p style="margin-bottom:0;">Replacement/Activation of SIM</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e84 ">
              <p style="margin-bottom:0;">B2CCmex_OFFERING_SIM_CARD</p>
            </td>

            <td data-label="TargetType" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e90 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="TargetEntity" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e96 ">
              <p style="margin-bottom:0;">B2CCmex_OFFERING_SIM_CARD</p>
            </td>

            <td data-label="TargetEntityContext" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e103 ">
              <p style="margin-bottom:0;">RootChild</p>
            </td>

            <td data-label="ParentEntity" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e109 ">
              <p style="margin-bottom:0;">VPL_OFFERING_SIM_ONLY_OFFER</p>
            </td>

            <td data-label="ParentEntityContext" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e115 ">
              <p style="margin-bottom:0;">Root</p>
            </td>

          </tr>
        </tbody>
      </table>

## Entering Custom Metadata for an Attribute at Product / Product Specification Level

Here's an example showing how you can represent an attribute with the TargetEntityContext of RootChild using custom metadata.

The target is an attribute of the product PS\_DEFAULT\_MOBILE, which is a child of the root offer, PLAN. There are two more child products under the RootChild PS\_DEFAULT\_MOBILE. Here, since the target entity is an attribute of a product at the RootChild level of the hierarchy, you would construct the custom metadata for this attribute as follows:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e209">
              <p style="margin-bottom:0;">IntegrationKey</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e215">
              <p style="margin-bottom:0;">Flow</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e221">
              <p style="margin-bottom:0;">Target</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e227">
              <p style="margin-bottom:0;">TargetType</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e233">
              <p style="margin-bottom:0;">TargetEntity</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e240">
              <p style="margin-bottom:0;">TargetEntityContext</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e246">
              <p style="margin-bottom:0;">ParentEntity</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e252">
              <p style="margin-bottom:0;">ParentEntityContext</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="IntegrationKey" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e209 ">
              <p style="margin-bottom:0;">ADULTFILTER</p>
            </td>

            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e215 ">
              <p style="margin-bottom:0;">Turn On/Off Adult Filter</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e221 ">
              <p style="margin-bottom:0;">ATT_ADULT_FILTER</p>
            </td>

            <td data-label="TargetType" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e227 ">
              <p style="margin-bottom:0;">Attribute</p>
            </td>

            <td data-label="TargetEntity" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e233 ">
              <p style="margin-bottom:0;">PS_DEFAULT_MOBILE</p>
            </td>

            <td data-label="TargetEntityContext" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e240 ">
              <p style="margin-bottom:0;">RootChild</p>
            </td>

            <td data-label="ParentEntity" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e246 ">
              <p style="margin-bottom:0;">None</p>
            </td>

            <td data-label="ParentEntityContext" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e252 ">
              <p style="margin-bottom:0;">Root</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note

This table is abbreviated for readability. Only the relevant columns are shown here.

If you want to configure an attribute at the product specification level, then you would construct the custom metadata for the attribute as follows. Note that the Target Entity can be a product or a product specification and the difference in the metadata setup between product and product specification levels is with respect to the value held in the Target Entity.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e344">
              <p style="margin-bottom:0;">Integration Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e350">
              <p style="margin-bottom:0;">Flow</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e356">
              <p style="margin-bottom:0;">Target</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e362">
              <p style="margin-bottom:0;">Target Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e368">
              <p style="margin-bottom:0;">Target Group</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e375">
              <p style="margin-bottom:0;">Target Entity</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e381">
              <p style="margin-bottom:0;">Target Entity
                Context</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e387">
              <p style="margin-bottom:0;">Parent Entity
                Context</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Integration Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e344 ">
              <p style="margin-bottom:0;">Sdc_Attr_ConsumerInternetPremium</p>
            </td>

            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e350 ">
              <p style="margin-bottom:0;">ServiceDetailsCard</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e356 ">
              <p style="margin-bottom:0;">B2CCmex_ATTR_CONTRACT_TERM</p>
            </td>

            <td data-label="Target Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e362 ">
              <p style="margin-bottom:0;">Attribute</p>
            </td>

            <td data-label="Target Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e368 ">
              <p style="margin-bottom:0;">Internet+TV</p>
            </td>

            <td data-label="Target Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e375 ">
              <p style="margin-bottom:0;">B2CCmex_INTERNET_PS</p>
            </td>

            <td data-label="Target Entity Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e381 ">
              <p style="margin-bottom:0;">RootChild</p>
            </td>

            <td data-label="Parent Entity Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e387 ">
              <p style="margin-bottom:0;">Root</p>
            </td>

          </tr>
        </tbody>
      </table>

## Sample Custom Metadata for a Root Target (Product)

The following table depicts a row in the custom metadata table. Here, only the most relevant columns are shown. This example shows the custom metadata for a product at the Root level of the product model hierarchy. Note that the Target Entity can be a product or a product specification.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e478">
              <p style="margin-bottom:0;">IntegrationKey</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e484">
              <p style="margin-bottom:0;">Flow</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e490">
              <p style="margin-bottom:0;">Target</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e496">
              <p style="margin-bottom:0;">TargetType</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e502">
              <p style="margin-bottom:0;">TargetEntity</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e509">
              <p style="margin-bottom:0;">TargetEntityContext</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e515">
              <p style="margin-bottom:0;">ParentEntity</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e521">
              <p style="margin-bottom:0;">ParentEntityContext</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="IntegrationKey" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e478 ">
              <p style="margin-bottom:0;">VPL_BLKP_OFFERING_SIM_ONLY_OFFER</p>
            </td>

            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e484 ">
              <p style="margin-bottom:0;">Bulk Preprovisioning Data</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e490 ">
              <p style="margin-bottom:0;">B2CCmex_OFFERING_SIM_ONLY_OFFER</p>
            </td>

            <td data-label="TargetType" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e496 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="TargetEntity" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e502 ">
              <p style="margin-bottom:0;">B2CCmex_OFFERING_SIM_ONLY_OFFER</p>
            </td>

            <td data-label="TargetEntityContext" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e509 ">
              <p style="margin-bottom:0;">Root</p>
            </td>

            <td data-label="ParentEntity" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e515 ">
              <p style="margin-bottom:0;">Root</p>
            </td>

            <td data-label="ParentEntityContext" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e521 ">
              <p style="margin-bottom:0;">Root</p>
            </td>

          </tr>
        </tbody>
      </table>

## Sample Custom Metadata for a RootChild Target (Attribute)

The following table depicts a row in the custom metadata table. Here, only the most relevant columns are shown. This example shows the custom metadata for an attribute at the RootChild level of the product model hierarchy. A RootChild is a child of the main root product. Note that the Target Entity can be a product or a product specification.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e613">
              <p style="margin-bottom:0;">IntegrationKey</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e619">
              <p style="margin-bottom:0;">Flow</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e625">
              <p style="margin-bottom:0;">Target</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e631">
              <p style="margin-bottom:0;">TargetType</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e637">
              <p style="margin-bottom:0;">TargetEntity</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e644">
              <p style="margin-bottom:0;">TargetEntityContext</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e650">
              <p style="margin-bottom:0;">ParentEntity</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e656">
              <p style="margin-bottom:0;">ParentEntityContext</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="IntegrationKey" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e613 ">
              <p style="margin-bottom:0;">VPL_MF_CALLER_ID_CR</p>
            </td>

            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e619 ">
              <p style="margin-bottom:0;">Manage Features</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e625 ">
              <p style="margin-bottom:0;">B2CCmex_ATTR_CALLER_ID_FEAT</p>
            </td>

            <td data-label="TargetType" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e631 ">
              <p style="margin-bottom:0;">Attribute</p>
            </td>

            <td data-label="TargetEntity" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e637 ">
              <p style="margin-bottom:0;">B2CCmex_OFFERING_MOBILE_SERVICES</p>
            </td>

            <td data-label="TargetEntityContext" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e644 ">
              <p style="margin-bottom:0;">RootChild</p>
            </td>

            <td data-label="ParentEntity" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e650 ">
              <p style="margin-bottom:0;">None</p>
            </td>

            <td data-label="ParentEntityContext" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e656 ">
              <p style="margin-bottom:0;">Root</p>
            </td>

          </tr>
        </tbody>
      </table>

## Sample Custom Metadata for a Child Target (Field) at Product / Product Specification Level

The following table depicts a row in the custom metadata table. Here, only the most relevant columns are shown. This example shows the custom metadata for a target at the Child level of the product model hierarchy. A Child is a target that is more than two levels below the root product in the product model hierarchy.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note

The reference product catalog model doesn't currently include any product at the Child target level. The sample values shown here are indicative of how you would provide custom metadata for a product at this level.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e753">
              <p style="margin-bottom:0;">IntegrationKey</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e759">
              <p style="margin-bottom:0;">Flow</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e765">
              <p style="margin-bottom:0;">Target</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e771">
              <p style="margin-bottom:0;">TargetType</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e777">
              <p style="margin-bottom:0;">TargetEntity</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e784">
              <p style="margin-bottom:0;">TargetEntityContext</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e790">
              <p style="margin-bottom:0;">ParentEntity</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e796">
              <p style="margin-bottom:0;">ParentEntityContext</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="IntegrationKey" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e753 ">
              <p style="margin-bottom:0;">VPL_BLKP_OFFERING_SIM_ONLY_OFFER</p>
            </td>

            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e759 ">
              <p style="margin-bottom:0;">Bulk Preprovisioning Data</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e765 ">
              <p style="margin-bottom:0;">vlocity_cmt__SubscriptionId__c</p>
            </td>

            <td data-label="TargetType" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e771 ">
              <p style="margin-bottom:0;">Field</p>
            </td>

            <td data-label="TargetEntity" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e777 ">
              <p style="margin-bottom:0;">PS_DEFAULT_MOBILE</p>
            </td>

            <td data-label="TargetEntityContext" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e784 ">
              <p style="margin-bottom:0;">RootChild</p>
            </td>

            <td data-label="ParentEntity" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e790 ">
              <p style="margin-bottom:0;">Root</p>
            </td>

            <td data-label="ParentEntityContext" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e796 ">
              <p style="margin-bottom:0;">Root</p>
            </td>

          </tr>
        </tbody>
      </table>

If you want to configure a field at the product specification level, then you would construct the custom metadata for the field as follows. Note that the Target Entity can be a product or a product specification and the difference in the metadata setup between product and product specification levels is with respect to the value held in the Target Entity.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e882">
              <p style="margin-bottom:0;">Integration Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e888">
              <p style="margin-bottom:0;">Flow</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e894">
              <p style="margin-bottom:0;">Target</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e900">
              <p style="margin-bottom:0;">TargetType</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e906">
              <p style="margin-bottom:0;">Target Group</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e913">
              <p style="margin-bottom:0;">Target Entity</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e919">
              <p style="margin-bottom:0;">Target Entity Context</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50746e925">
              <p style="margin-bottom:0;">Parent Entity
                Context</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Integration Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e882 ">
              <p style="margin-bottom:0;">Sdc_Fld_TvPack_Name</p>
            </td>

            <td data-label="Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e888 ">
              <p style="margin-bottom:0;">ServiceDetailsCard</p>
            </td>

            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e894 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="TargetType" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e900 ">
              <p style="margin-bottom:0;">Field</p>
            </td>

            <td data-label="Target Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e906 ">
              <p style="margin-bottom:0;">TV</p>
            </td>

            <td data-label="Target Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e913 ">
              <p style="margin-bottom:0;">B2CCmex_TV_PACK_PS</p>
            </td>

            <td data-label="Target Entity Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e919 ">
              <p style="margin-bottom:0;">RootChild</p>
            </td>

            <td data-label="Parent Entity Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d50746e925 ">
              <p style="margin-bottom:0;">Root</p>
            </td>

          </tr>
        </tbody>
      </table>