---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47ead6c68835b99170a05c690e8e64298ea5fa03fb8f442e339b3c6653363b57
title: Response Format for Cart-Based APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-response-format-for-cart-based-apis.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-response-format-for-cart-based-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d469954909beb12c7f567a21efcc57f1163fe9cea5351a3dfee0c903bd9719fb
products:
  - Industry Solutions
---
# Response Format for Cart-Based APIs

API responses for the Cart-based APIs permit a structured interaction between the requesting entities and back-end operations and are composed of objects wrapped in a result object. The wrapper object used is represented by a JSONResult class while most result records are represented by the JSONRecord base class.



Based on every specific API, the records construct or JSONRecord can represent a different physical database record or a unit of information. The JSONRecord construct supports a hierarchical representation of the data when required, which is accomplished through the use of the nameResult property of the JSONRecord class.

The following table lists the wrapper classes. Note that not all listed properties are used by each vertical.

| Apex Class Name | Parent Class | Description                                              | Properties |
| --------------- | ------------ | -------------------------------------------------------- | ---------- |
| JSONAttribute   | JSONRecord   | Represents a single product attribute and its properties | <ul>       |

     <li>dataType: The data type of the attribute to indicate which native type this attribute accept: Integer, Boolean, String, Date, Datetime and so on.</li>

     <li>inputType: The UI display of the attribute. This indicates whether an attribute should be rendered as a radio, checkbox or input box and so on.</li>

     <li>multiselect: Flag to indicate if this is a multiselection.</li>

     <li>values: List of possible values.</li>

     <li>required: Specifies the required flag.</li>

     <li>readonly: Specifies the read-only flag.</li>

     <li>placeholder: Specifies the placeholder.</li>

     <li>maxlength: Specifies the maxlength.</li>

     <li>minlength: Specifies the minlength.</li>

     <li>min: Specifies the min.</li>

     <li>max: Specifies the max.</li>

     <li>pattern: Specifies the pattern.</li>

     <li>autocomplete: Specifies the autocomplete flag.</li>

     <li>step: Specifies the step.</li>

     <li>attributeId: Specifies the attributeId.</li>

     <li>label: Specifies the label.</li>

     <li>formatMask: Specifies the formatMask.</li>

     <li>hasRules: Specifies the hasRules flag.</li>

     <li>customTemplate: For custom rendering of the Attribute (such as Buttons)</li>

     <li>disabled: Same as readonly.</li>

     <li>hidden: Specifies the hidden flag.</li>

     <li>filterable: Specifies the filterable flag.</li>

     <li>cloneable: Specifies the cloneable flag.</li>

     <li>description: Specifies the value description.</li>

     <li>userValues: Specifies selected values.</li>

     <li>isRatingAttribute: Specifies the isRatingAttribute flag.</li>

     <li>code: Specifies the code.</li>

     <li>rules: Specifies the list rules.</li>

     <li>isNotTranslatable: Specifies the isNotTranslatable flag.</li>

  </ul>|
|JSONCategory|JSONRecord|Represents a single product attribute category and its properties.|<ul>
     <li>id: The ID of the record.</li>
  
     <li>name: The name of the record.</li>
  
     <li>childCategories: The list of the child categories.</li>
  </ul>|
|JSONRecord|N/A|A value object that represents a record. A record can be an attribute, product, order, quote, opportunity or line item.|<ul>
     <li>messages: Informational, warning, or error message associated with this result.</li>
  
     <li>actions: Remote action or API that are associated with this result. For example, the action for attributes filtering will be search product.</li>
  
     <li>fields: A map of name and value for fields. For example: CategoryCode__c:"Installation", CategoryCodeId:"801360000000oQ9"</li>
  
     <li>nameResult: A map that contains the child JSONResult. For example, the root product JSONResult will contain a list of product records. Each record will contain a nameResult of child product result.</li>
  
     <li>promotion: Promotion child products results</li>
  
     <li>displaySequence: The display sequence of that record.</li>
  </ul>|
|JSONAttribute.JSONValue|N/A|Represents a single Product Attribute Value.|<ul>
     <li>name: Unique name of the value.</li>
  
     <li>label: Display label of the value that could be used in dropdown, checkbox or radio button.</li>
  
     <li>value: The value that will be stored.</li>
  
     <li>defaultValue: Default value.</li>
  
     <li>selected: Flag to indicate if this is selected or not.</li>
  
     <li>defaultSelected: Default selection of the value.</li>
  
     <li>readonly: Specifies the read only flag.</li>
  
     <li>disabled: Specifies the disabled flag.</li>
  
     <li>displaySequence: Specifies the displaySequence.</li>
  </ul>|
|JSONResult|N/A|The main value object that encapsulates API responses.|<ul>
     <li>totalSize: The size of the records. This is the total number, not necessary the same of records.size(). For example, if there are 200 attributes and the number of records being return is 20. The totalSize will be 200. It serves as an indicator to fetch more records.</li>
  
     <li>messages: Informational, warning, or error message associated with this result.</li>
  
     <li>actions: Remote action or API that are associated with this result. For example, the action for attributes filtering will be search product.</li>
  
     <li>records: List of records.</li>
  </ul>|
