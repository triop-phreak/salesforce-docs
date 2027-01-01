---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cca40071cc3556f5816751fe4313531ccd2581f3ceee653bbc22e3be106295c
title: Media Plan Customization Decision Table Hierarchy and CSV Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_customization_decision_table_csv.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_decision_table_csv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07f5145d94a3245ce8221ad1457c6b2625335679fce1cc6b9dd9aea51033855d
description: Before admins create decision tables to control the quick actions for ad placements and the Line Item Configuration settings in media plans, the admins must prepare of set of .csv files that drive the configuration of the decision tables.
products:
  - Media
release: "264"
---
# Media Plan Customization Decision Table Hierarchy and CSV Files

Before admins create decision tables to control the quick actions for ad placements and the Line Item Configuration settings in media plans, the admins must prepare of set of .csv files that drive the configuration of the decision tables.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

## Decision Table Hierarchy

The decision tables are designed to work in a hierarchy. The decision tables are run every time a media plan is opened or refreshed. Here's the list of decision tables and their hierarchy:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111903e76">Parent</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111903e79">What the Parent Decision Table Does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111903e82">Media Plan Configuration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111903e85">Child</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111903e88">What Does the Child Decision Tables Do</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parent" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d111903e76 ">ASM Metadata Header Rules</td>

            <td data-label="What the Parent Decision Table Does" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d111903e79 ">Decides which child decision tables to execute based on the configuration
              of just the media plan and not the ad placements in the media plan.</td>

            <td data-label="Media Plan Configuration" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d111903e82 ">These decision tables are executed when the media plan's related quote
              status is Draft and there isn't a value for the original action type.</td>

            <td data-label="Child" class="slds-cell-wrap" style="vertical-align:top;" headers="d111903e85 ">ASM Draft Grid Rules</td>

            <td data-label="What Does the Child Decision Tables Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d111903e88 ">Decides which quick actions and Line Item Configuration panel tabs are available for
              an ad placement based on ad placement's inherited product configuration.</td>

          </tr>
          <tr class="">
            <td data-label="Child" class="slds-cell-wrap" style="vertical-align:top;" headers="d111903e85 ">ASM Draft FieldConfig Rules</td>

            <td data-label="What Does the Child Decision Tables Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d111903e88 ">Decides which fields on the Line Item tab of the Line Item Configuration panel are
              required, read-only, and hidden based on ad placement's inherited product
              configuration.</td>

          </tr>
          <tr class="">
            <td data-label="Media Plan Configuration" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d111903e82 ">These decision tables are executed when the media plan's related quote
              status is Draft and original action type is Amend.</td>

            <td data-label="Child" class="slds-cell-wrap" style="vertical-align:top;" headers="d111903e85 ">ASM Draft Amend Grid Rules</td>

            <td data-label="What Does the Child Decision Tables Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d111903e88 ">Decides which quick actions and Line Item Configuration panel tabs are available for
              an ad placement based on ad placement's inherited product configuration in media plans for
              amended orders.</td>

          </tr>
          <tr class="">
            <td data-label="Child" class="slds-cell-wrap" style="vertical-align:top;" headers="d111903e85 ">ASM Draft Amend FieldConfig Rules</td>

            <td data-label="What Does the Child Decision Tables Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d111903e88 ">Decides which fields on the Line Item tab of the Line Item Configuration panel are
              required, read-only, and hidden based on ad placement's inherited product configuration in
              media plans for amended orders..</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important Before you use the succeeding tables to prepare the .csv files for your decision tables, keep in mind that cells in your .csv files that represent cells in the succeeding tables with the value N/A must be empty.

## CSV File Structure for ASM Metadata Header Rules Decision Table

Here the structure of the columns and rows that you must replicate in your .csv file for the ASM Metadata Header Rules decision table:

    
| DealType | QuoteStatus | QuoteActionType | FieldConfigurationDecisionTableAPIName | GridDecisionTableAPIName |
| --- | --- | --- | --- | --- |
| Direct-sales | Draft | N/A | ASM\_Draft\_FieldConfig\_Rules | ASM\_Draft\_Grid\_Rules |
| Direct-sales | Draft | Amend | ASM\_Draft\_Amend\_FieldConfig\_Rules | ASM\_Draft\_Amend\_Grid\_Rules |

Here's the classification of the column headers:

- Input fields:
    - DealType
        
        When the decision table is executed, the value source is the Deal Type field of the Ad Opportunity object.
    - QuoteStatus
        
        When the decision table is executed, the value source is the Status field of the Quote object.
    - QuoteActionType
        
        When the decision table is executed, the value source is the Original Action Type field of the Quote object.
- Output fields:
    - FieldConfigurationDecisionTableAPIName
    - GridDecisionTableAPIName

Here are a few things to consider while configuring the .csv file for the ASM Metadata Header Rules decision table:

- You can't add extra input fields.
- You can't add input field values such as Any and All that multiple media plan configurations.
- The values provided for the input fields are case sensitive and the values for the putput fields aren't case sensitive.

## CSV File Structure for ASM Draft Grid Rules Decision Table

Here the structure of the columns and rows that you must replicate in your .csv file for the ASM Draft Grid Rules Rules decision table:

     
| QuoteLineItemActionType | ProductFamily | DerivedLineItemTag | ProductClassification | ApplicableActions | ApplicableTabs |
| --- | --- | --- | --- | --- | --- |
| N/A | Digital | Static Simple Product | Digital Non Media | edit, clone, delete | lineitemdetails, attributes |
| N/A | Digital | Static Bundled Product | Digital Non Media | edit, clone, delete | lineitemdetails, bundles |
| N/A | Digital | Static Child Simple Product | Digital Non Media | edit | lineitemdetails, attributes |
| N/A | Digital | Static Child Bundled Product | Digital Non Media | edit | lineitemdetails, bundles |
| N/A | Digital | Static Grandchild Simple Product | Digital Non Media | edit | lineitemdetails, attributes |
| N/A | Digital | Configurable Simple Product | Digital Non Media | edit, clone, delete | lineitemdetails, attributes |
| N/A | Digital | Configurable Bundled Product | Digital Non Media | edit, clone, delete | lineitemdetails, bundles |
| N/A | Digital | Configurable Child Simple Product | Digital Non Media | edit | lineitemdetails, attributes |
| N/A | Digital | Configurable Child Bundled Product | Digital Non Media | edit | lineitemdetails, bundles |
| N/A | Digital | Configurable Grandchild Simple Product | Digital Non Media | edit | lineitemdetails, attributes |
| ALL | ALL | Static Simple Product | ALL | edit, clone, delete | lineitemdetails, attributes, delivery, creatives, targeting |
| ALL | ALL | Static Bundled Product | ALL | edit, clone, delete | lineitemdetails,bundles |
| ALL | ALL | Static Child Simple Product | ALL | edit | lineitemdetails, attributes, delivery, creatives, targeting |
| ALL | ALL | Static Child Bundled Product | ALL | edit | lineitemdetails,bundles |
| ALL | ALL | Static Grandchild Simple Product | ALL | edit | lineitemdetails, attributes, delivery, creatives, targeting |
| ALL | ALL | Configurable Simple Product | ALL | edit, clone, delete | lineitemdetails, attributes, delivery, creatives, targeting |
| ALL | ALL | Configurable Bundled Product | ALL | edit, clone, delete | lineitemdetails,bundles |
| ALL | ALL | Configurable Child Simple Product | ALL | edit | lineitemdetails, attributes, delivery, creatives, targeting |
| ALL | ALL | Configurable Child Bundled Product | ALL | edit | lineitemdetails,bundles |
| ALL | ALL | Configurable Grandchild Simple Product | ALL | edit | lineitemdetails, attributes, delivery, creatives, targeting |

Here's the classification of the column headers:

- Input fields:
    - QuoteLineItemActionType
        
        When the decision table is executed, the value source is the Quote Action lookup field of the Quote Line Item object.
    - ProductFamily
        
        When the decision table is executed, the value source is the Product Family field of the Product object.
    - DerivedLineItemTag
        
        When the decision table is executed, the value isn't sourced from an object field. There are a fixed set of values that are supported by this input field and the list of supported values are available in the .csv file structure.
    - ProductClassification
        
        When the decision table is executed, the value source is the Based On lookup field of the Product object.
- Output fields:
    - ApplicableActions
    - ApplicableTabs

Here are a few things to consider while configuring the .csv file for the ASM Draft Grid Rules decision table:

- You can't add extra input fields.
- The values provided for the input fields are case sensitive and the values for the putput fields aren't case sensitive.
- The output fields support multiple values with each value seperated by a comma.
- The rule where all the input field values match the media plan configuration is retrieved and other partial matches are ignored.

## CSV File Structure for ASM Draft FieldConfig Rules Decision Table

Here the structure of the columns and rows that you must replicate in your .csv file for the ASM Draft FieldConfig Rules decision table:

       
| QuoteLineItemActionType | ProductFamily | DerivedLineItemTag | ProductClassification | ConfigurationKey | ReadOnlyFields | RequiredFields | HiddenFields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| N/A | Digital | Static Simple Product | Digital Non Media | sidepanel-lineitemdetails | QuoteLineItem.Quantity | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| N/A | Digital | Static Bundled Product | Digital Non Media | sidepanel-lineitemdetails | QuoteLineItem.Quantity | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| N/A | Digital | Static Child Simple Product | Digital Non Media | sidepanel-lineitemdetails | QuoteLineItem.Quantity | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| N/A | Digital | Static Child Bundled Product | Digital Non Media | sidepanel-lineitemdetails | QuoteLineItem.Quantity | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| N/A | Digital | Static Grandchild Simple Product | Digital Non Media | sidepanel-lineitemdetails | QuoteLineItem.Quantity | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| N/A | Digital | Configurable Simple Product | Digital Non Media | sidepanel-lineitemdetails | N/A | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| N/A | Digital | Configurable Bundled Product | Digital Non Media | sidepanel-lineitemdetails | N/A | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| N/A | Digital | Configurable Child Simple Product | Digital Non Media | sidepanel-lineitemdetails | N/A | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| N/A | Digital | Configurable Child Bundled Product | Digital Non Media | sidepanel-lineitemdetails | N/A | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| N/A | Digital | Configurable Grandchild Simple Product | Digital Non Media | sidepanel-lineitemdetails | N/A | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |

Here's the classification of the column headers:

- Input fields:
    - QuoteLineItemActionType
        
        When the decision table is executed, the value source is the Quote Action lookup field of the Quote Line Item object.
    - ProductFamily
        
        When the decision table is executed, the value source is the Product Family field of the Product object.
    - DerivedLineItemTag
        
        When the decision table is executed, the value isn't sourced from an object field. There are a fixed set of values that are supported by this input field and the list of supported values are available in the .csv file structure.
    - ProductClassification
        
        When the decision table is executed, the value source is the Based On lookup field of the Product object.
    - ConfigurationKey
        
        When the decision table is executed, the value isn't sourced from an object field. There are a fixed set of values that are supported by this input field and the list of supported values are available in the .csv file structure. Each supported value uniquely represents a tab on the Line Item Configuration panel
- Output fields:
    - ReadOnlyFields
    - RequiredFields
    - HiddenFields

Here are a few things to consider while configuring the .csv file for the ASM Draft FieldConfig Rules decision table:

- You can't add extra input fields.
- The values provided for the input fields are case sensitive and the values for the putput fields aren't case sensitive.
- The output fields support multiple values with each value seperated by a comma.
    
    Each value represents an object field and the naming convention for the values is: {object developer name}.{field developer name}.
- You can't add formula fields where the formula references other fields as an output field value.
- The rule where all the input field values match the media plan configuration is retrieved and other partial matches are ignored.

## CSV File Structure for ASM Draft Amend Grid Rules Decision Table

Here the structure of the columns and rows that you must replicate in your .csv file for the ASM Draft Amend Grid Rules decision table:

     
| QuoteLineItemActionType | ProductFamily | DerivedLineItemTag | ProductClassification | ApplicableActions | ApplicableTabs |
| --- | --- | --- | --- | --- | --- |
| Amend | Digital | Static Simple Product | Digital Non Media | edit, clone, delete | lineitemdetails, attributes |
| Amend | Digital | Static Bundled Product | Digital Non Media | edit, clone, delete | lineitemdetails, bundles |
| Amend | Digital | Static Child Simple Product | Digital Non Media | edit | lineitemdetails, attributes |
| Amend | Digital | Static Child Bundled Product | Digital Non Media | edit | lineitemdetails, bundles |
| Amend | Digital | Static Grandchild Simple Product | Digital Non Media | edit | lineitemdetails, attributes |
| Amend | Digital | Configurable Simple Product | Digital Non Media | edit, clone, delete | lineitemdetails, attributes |
| Amend | Digital | Configurable Bundled Product | Digital Non Media | edit, clone, delete | lineitemdetails, bundles |
| Amend | Digital | Configurable Child Simple Product | Digital Non Media | edit | lineitemdetails, attributes |
| Amend | Digital | Configurable Child Bundled Product | Digital Non Media | edit | lineitemdetails, bundles |
| Amend | Digital | Configurable Grandchild Simple Product | Digital Non Media | edit | lineitemdetails, attributes |
| No Change | Digital | Static Simple Product | Digital Non Media | edit, clone, delete | lineitemdetails, attributes |
| No Change | Digital | Static Bundled Product | Digital Non Media | edit, clone, delete | lineitemdetails, bundles |
| No Change | Digital | Static Child Simple Product | Digital Non Media | edit | lineitemdetails, attributes |
| No Change | Digital | Static Child Bundled Product | Digital Non Media | edit | lineitemdetails, bundles |
| No Change | Digital | Static Grandchild Simple Product | Digital Non Media | edit | lineitemdetails, attributes |
| No Change | Digital | Configurable Simple Product | Digital Non Media | edit, clone, delete | lineitemdetails, attributes |
| No Change | Digital | Configurable Bundled Product | Digital Non Media | edit, clone, delete | lineitemdetails, bundles |
| No Change | Digital | Configurable Child Simple Product | Digital Non Media | edit | lineitemdetails, attributes |
| No Change | Digital | Configurable Child Bundled Product | Digital Non Media | edit | lineitemdetails, bundles |
| No Change | Digital | Configurable Grandchild Simple Product | Digital Non Media | edit | lineitemdetails, attributes |
| N/A | Digital | Static Simple Product | Digital Non Media | edit, clone, delete | lineitemdetails, attributes |
| N/A | Digital | Static Bundled Product | Digital Non Media | edit, clone, delete | lineitemdetails, bundles |
| N/A | Digital | Static Child Simple Product | Digital Non Media | edit | lineitemdetails, attributes |
| N/A | Digital | Static Child Bundled Product | Digital Non Media | edit | lineitemdetails, bundles |
| N/A | Digital | Static Grandchild Simple Product | Digital Non Media | edit | lineitemdetails, attributes |
| N/A | Digital | Configurable Simple Product | Digital Non Media | edit, clone, delete | lineitemdetails, attributes |
| Digital | N/A | Configurable Bundled Product | Digital Non Media | edit, clone, delete | lineitemdetails, bundles |
| Digital | N/A | Configurable Child Simple Product | Digital Non Media | edit | lineitemdetails, attributes |
| Digital | N/A | Configurable Child Bundled Product | Digital Non Media | edit | lineitemdetails, bundles |
| Digital | N/A | Configurable Grandchild Simple Product | Digital Non Media | edit | lineitemdetails, attributes |
| ALL | ALL | Static Simple Product | ALL | edit, clone, delete | lineitemdetails, attributes, delivery, creatives, targeting |
| ALL | ALL | Static Bundled Product | ALL | edit, clone, delete | lineitemdetails, bundles |
| ALL | ALL | Static Child Simple Product | ALL | edit | lineitemdetails, attributes, delivery, creatives, targeting |
| ALL | ALL | Static Child Bundled Product | ALL | edit | lineitemdetails, attributes, delivery, creatives, targeting |
| ALL | ALL | Static Grandchild Simple Product | ALL | edit | lineitemdetails, attributes, delivery, creatives, targeting |
| ALL | ALL | Configurable Simple Product | ALL | edit, clone, delete | lineitemdetails, attributes, delivery, creatives, targeting |
| ALL | ALL | Configurable Bundled Product | ALL | edit, clone, delete | lineitemdetails, bundles |
| ALL | ALL | Configurable Child Simple Product | ALL | edit | lineitemdetails, attributes, delivery, creatives, targeting |
| ALL | ALL | Configurable Child Bundled Product | ALL | edit | lineitemdetails, attributes, delivery, creatives, targeting |
| ALL | ALL | Configurable Grandchild Simple Product | ALL | edit, clone, delete | lineitemdetails, bundles |

Here's the classification of the column headers:

- Input fields:
    - QuoteLineItemActionType
        
        When the decision table is executed, the value source is the Quote Action lookup field of the Quote Line Item object.
    - ProductFamily
        
        When the decision table is executed, the value source is the Product Family field of the Product object.
    - DerivedLineItemTag
        
        When the decision table is executed, the value isn't sourced from an object field. There are a fixed set of values that are supported by this input field and the list of supported values are available in the .csv file structure.
    - ProductClassification
        
        When the decision table is executed, the value source is the Based On lookup field of the Product object.
- Output fields:
    - ApplicableActions
    - ApplicableTabs

Here are a few things to consider while configuring the .csv file for the ASM Draft Grid Rules decision table:

- You can't add extra input fields.
- The values provided for the input fields are case sensitive and the values for the putput fields aren't case sensitive.
- The output fields support multiple values with each value seperated by a comma.
- The rule where all the input field values match the media plan configuration is retrieved and other partial matches are ignored.

## CSV File Structure for ASM Draft Amend FieldConfig Rules Decision Table

Here the structure of the columns and rows that you must replicate in your .csv file for the ASM Draft Amend FieldConfig Rules decision table:

       
| QuoteLineItemActionType | ProductFamily | DerivedLineItemTag | ProductClassification | ConfigurationKey | ReadOnlyFields | ReadOnlyFields | HiddenFields |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Amend | Digital | Static Simple Product | Digital Non Media | sidepanel-lineitemdetails | QuoteLineItem.Quantity, AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| Amend | Digital | Static Bundled Product | Digital Non Media | sidepanel-lineitemdetails | QuoteLineItem.Quantity, AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| Amend | Digital | Static Child Simple Product | Digital Non Media | sidepanel-lineitemdetails | QuoteLineItem.Quantity, AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| Amend | Digital | Static Child Bundled Product | Digital Non Media | sidepanel-lineitemdetails | QuoteLineItem.Quantity, AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| Amend | Digital | Static Grandchild Simple Product | Digital Non Media | sidepanel-lineitemdetails | QuoteLineItem.Quantity, AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| Amend | Digital | Configurable Simple Product | Digital Non Media | sidepanel-lineitemdetails | AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| Amend | Digital | Configurable Bundled Product | Digital Non Media | sidepanel-lineitemdetails | AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| Amend | Digital | Configurable Child Simple Product | Digital Non Media | sidepanel-lineitemdetails | AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| Amend | Digital | Configurable Child Bundled Product | Digital Non Media | sidepanel-lineitemdetails | AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| Amend | Digital | Configurable Grandchild Simple Product | Digital Non Media | sidepanel-lineitemdetails | AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| No Change | Digital | Static Simple Product | Digital Non Media | sidepanel-lineitemdetails | QuoteLineItem.Quantity, AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| No Change | Digital | Static Bundled Product | Digital Non Media | sidepanel-lineitemdetails | QuoteLineItem.Quantity, AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| No Change | Digital | Static Child Simple Product | Digital Non Media | sidepanel-lineitemdetails | QuoteLineItem.Quantity, AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| No Change | Digital | Static Child Bundled Product | Digital Non Media | sidepanel-lineitemdetails | QuoteLineItem.Quantity, AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| No Change | Digital | Static Grandchild Simple Product | Digital Non Media | sidepanel-lineitemdetails | QuoteLineItem.Quantity, AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| No Change | Digital | Configurable Simple Product | Digital Non Media | sidepanel-lineitemdetails | AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| No Change | Digital | Configurable Bundled Product | Digital Non Media | sidepanel-lineitemdetails | AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| No Change | Digital | Configurable Child Simple Product | Digital Non Media | sidepanel-lineitemdetails | AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| No Change | Digital | Configurable Child Bundled Product | Digital Non Media | sidepanel-lineitemdetails | AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| No Change | Digital | Configurable Grandchild Simple Product | Digital Non Media | sidepanel-lineitemdetails | AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| N/A | Digital | Static Simple Product | Digital Non Media | sidepanel-lineitemdetails | QuoteLineItem.Quantity, AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| N/A | Digital | Static Bundled Product | Digital Non Media | sidepanel-lineitemdetails | QuoteLineItem.Quantity, AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| N/A | Digital | Static Child Simple Product | Digital Non Media | sidepanel-lineitemdetails | QuoteLineItem.Quantity, AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| N/A | Digital | Static Child Bundled Product | Digital Non Media | sidepanel-lineitemdetails | QuoteLineItem.Quantity, AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| N/A | Digital | Static Grandchild Simple Product | Digital Non Media | sidepanel-lineitemdetails | QuoteLineItem.Quantity, AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| N/A | Digital | Configurable Simple Product | Digital Non Media | sidepanel-lineitemdetails | AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| N/A | Digital | Configurable Bundled Product | Digital Non Media | sidepanel-lineitemdetails | AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| N/A | Digital | Configurable Child Simple Product | Digital Non Media | sidepanel-lineitemdetails | AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| N/A | Digital | Configurable Child Bundled Product | Digital Non Media | sidepanel-lineitemdetails | AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| N/A | Digital | Configurable Grandchild Simple Product | Digital Non Media | sidepanel-lineitemdetails | AdQuoteLine.PricingModel | N/A | QuoteLineItem.DiscountAmount, QuoteLineItem.Discount, AdQuoteLine.AdServerFees, AdQuoteLine.RevisedPrice |
| N/A | N/A | ALL | ALL | Static Simple Product | ALL | sidepanel-lineitemdetails | QuoteLineItem.Quantity, AdQuoteLine.PricingModel |
| N/A | N/A | ALL | ALL | Static Bundled Product | ALL | sidepanel-lineitemdetails | QuoteLineItem.Quantity, AdQuoteLine.PricingModel |
| N/A | N/A | ALL | ALL | Static Child Simple Product | ALL | sidepanel-lineitemdetails | QuoteLineItem.Quantity, AdQuoteLine.PricingModel |
| N/A | N/A | ALL | ALL | Static Child Bundled Product | ALL | sidepanel-lineitemdetails | QuoteLineItem.Quantity, AdQuoteLine.PricingModel |
| N/A | N/A | ALL | ALL | Static Grandchild Simple Product | ALL | sidepanel-lineitemdetails | QuoteLineItem.Quantity, AdQuoteLine.PricingModel |
| N/A | N/A | ALL | ALL | Configurable Simple Product | ALL | sidepanel-lineitemdetails | AdQuoteLine.PricingModel |
| N/A | N/A | ALL | ALL | Configurable Bundled Product | ALL | sidepanel-lineitemdetails | AdQuoteLine.PricingModel |
| N/A | N/A | ALL | ALL | Configurable Child Simple Product | ALL | sidepanel-lineitemdetails | AdQuoteLine.PricingModel |
| N/A | N/A | ALL | ALL | Configurable Child Bundled Product | ALL | sidepanel-lineitemdetails | AdQuoteLine.PricingModel |
| N/A | N/A | ALL | ALL | Configurable Grandchild Simple Product | ALL | sidepanel-lineitemdetails | AdQuoteLine.PricingModel |

Here's the classification of the column headers:

- Input fields:
    - QuoteLineItemActionType
        
        When the decision table is executed, the value source is the Quote Action lookup field of the Quote Line Item object.
    - ProductFamily
        
        When the decision table is executed, the value source is the Product Family field of the Product object.
    - DerivedLineItemTag
        
        When the decision table is executed, the value isn't sourced from an object field. There are a fixed set of values that are supported by this input field and the list of supported values are available in the .csv file structure.
    - ProductClassification
        
        When the decision table is executed, the value source is the Based On lookup field of the Product object.
    - ConfigurationKey
        
        When the decision table is executed, the value isn't sourced from an object field. There are a fixed set of values that are supported by this input field and the list of supported values are available in the .csv file structure. Each supported value uniquely represents a tab on the Line Item Configuration panel
- Output fields:
    - ReadOnlyFields
    - RequiredFields
    - HiddenFields

Here are a few things to consider while configuring the .csv file for the ASM Draft FieldConfig Rules decision table:

- You can't add extra input fields.
- The values provided for the input fields are case sensitive and the values for the putput fields aren't case sensitive.
- The output fields support multiple values with each value seperated by a comma.
    
    Each value represents an object field and the naming convention for the values is: {object developer name}.{field developer name}.
- You can't add formula fields where the formula references other fields as an output field value.
- The rule where all the input field values match the media plan configuration is retrieved and other partial matches are ignored.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note After you update a decision table—such as adding, updating, or removing rows—refresh the decision table so that its outcomes are based on the latest data. For instructions, see [Refresh a Decision Table](https://help.salesforce.com/s/articleView?id=ind.bre_refresh_decision_table.htm&type=5&language=en_US).