---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a111f0007521a17d259853d3cf0ea30e126153ab61d7b691a2ffbadba2fc6634
title: Supported Data Types in Flows
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-data-types.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-data-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb0d9623ad8f5e485b729fd0024de89234aacc6f8e4b16ec37c057f84a2d6b06
products:
  - Salesforce Platform
---
# Supported Data Types in Flows

Not all custom Lightning web component data types are supported in flows. You can map only these types and their associated collection types between flows and custom Lightning web components.

| Flow Data Type                                    | Lightning Web Components Data Type                          | Valid Values                                                                                                                                                                                                                                                              |
| ------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Apex (Flow Label: Apex-Defined)                   | Custom Apex class                                           | Apex classes that define `@AuraEnabled` fields. Supported data types in an Apex class are Boolean, Integer, Long, Decimal, Double, Date, DateTime, and String. Each data type supports single values and Lists.                                                           |
| Boolean                                           | Boolean                                                     | True values: <ul><li>`true`</li><li>`1`</li><li>An equivalent expression</li></ul>False values:<ul><li>`false`</li><li>`0`</li><li>An equivalent expression</li></ul>                                                                                                     |
| Currency                                          | Integer                                                     | Numeric value or equivalent expression                                                                                                                                                                                                                                    |
| Date                                              | Date                                                        | `"YYYY-MM-DD"` or equivalent expression                                                                                                                                                                                                                                   |
| DateTime (Flow Label: Date/Time)                  | DateTime                                                    | `"YYYY-MM-DDThh:mm:ssZ"` or equivalent expression                                                                                                                                                                                                                         |
| Email                                             | String                                                      | Email addresses                                                                                                                                                                                                                                                           |
| Number                                            | Number                                                      | Numeric value or equivalent expression                                                                                                                                                                                                                                    |
| Multipicklist (Flow Label: Multi-Select Picklist) | String                                                      | String value or equivalent expression using a semi-colon delimited format: "Blue; Green; Yellow"                                                                                                                                                                          |
| Percent                                           | Double                                                      | Percent values                                                                                                                                                                                                                                                            |
| Phone                                             | String                                                      | Phone numbers. Values can include alphabetic characters.                                                                                                                                                                                                                  |
| Picklist                                          | String                                                      | String value or equivalent expression                                                                                                                                                                                                                                     |
| sObject (Flow Label: Record)                      | The API name of the specific object such as Account or Case | Map of key-value pairs or equivalent expression. Flow record values map only to attributes whose type is the specific object. For example, an account record variable can be mapped only to an attribute whose type is Account. Flows don’t support the Object data type. |
| String (Flow Label: Text)                         | String                                                      | String value or equivalent expression                                                                                                                                                                                                                                     |
| URL                                               | String                                                      | URL values. Client applications commonly display URLs as hyperlinks.                                                                                                                                                                                                      |
