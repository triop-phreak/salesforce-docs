---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cb11d64314b781dbedca9610befa94119e7d7df2fe5cef212febeadfbfa6e3e
title: Datatable Column Config
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_datatable_column_config.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_datatable_column_config.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61cdf236b4f8117de27d3344d49fc7a4602380ff68bfdb0dfd00499e9086ba27
products:
  - Consumer Goods
---
# Datatable Column Config

Represents the datatable column configuration defined in the Assortment Product UI Config for the assortment.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`fieldApiName`|String|Stores the API name of the field, which must start with a letter and contain only alphanumeric characters and underscores.|68.0|
|`fieldLabel`|String|Stores the label displayed for the field in the user interface.|68.0|
|`objectName`|String|Stores the API name of the object. Valid values are Product2, AssortmentProduct, AssortmentProdtListMdl, and ProductInternalOrgUnit.|68.0|
|`displayOrder`|Integer|Specifies the numeric position of the column in the product grid.|68.0|
|`isEditable`|Boolean|Indicates whether the field can be edited in the product grid.|68.0|
|`isSearchable`|Boolean|Indicates whether the field can be used as a search parameter in the product grid.|68.0|
|`isSortable`|Boolean|Indicates whether the product grid can be sorted by the field.|68.0|
|`isVisible`|Boolean|Indicates whether the field is displayed in the product grid.|68.0|
|`fieldWidth`|String|Stores the column width as a percentage. Overrides the default width when specified.|68.0|
|`typeAttributes`|String|Stores JSON-formatted configuration that extends the typeAttributes properties of the Lightning datatable component.|68.0|
|`fieldName`|String|Stores the response row data key used by the Lightning datatable component. This field is a connect API concern and has no object counterpart.|68.0|
|`type`|String|Stores the UDD data type of the field. Valid values include CURRENCY, DOUBLE, DATEONLY, BOOLEAN, and TEXT.|68.0|
