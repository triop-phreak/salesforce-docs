---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bc1dcb9b10933aef8336cd68ba9d8ee5968591dbbabe01b615dd5986dc65b4a
title: Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4d757d3c9ebb2a8f9ee85239b88cfab36f012865b05c3e7d1bf01c55c7cd97c
description: The Events element is a container where you can define different events specific to a UI element. The name of an Event Tag is the name of the event triggered by the UI Element. These UI-specific Event elements are described on the same page as their respective UI element.
products:
  - Consumer Goods
release: "264"
---
# Events

The Events element is a container where you can define different events specific to a UI element. The name of an Event Tag is the name of the event triggered by the UI Element. These UI-specific Event elements are described on the same page as their respective UI element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

The table lists the Events element attributes.

   
| Attribute | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| name | The event which will be called in the process or framework. | Any string (triggers event in Process) or special pattern events like filterchangedevent and masterselectedevent. | Yes |

## Param

The Param element is a container for different parameters that use the Param element and has no attributes. The Param element defines a parameter that is passed to the called event.

The table lists the Param element attributes.

   
| Attribute | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| name | The name of the parameter. | Any string | Yes |
| value | The value of the parameter. | Any available attribute. | Yes |

## FilterParam

The FilterParam element defines a special filter description used for the ImageSelector in a FilterArea.

   
| Attribute | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| ItemAttribute | The attribute of the list item used to filter. | variable (for example, boPointOfSale. pKey) | yes |
| FilterMethod | The method used to compare the Attributes. | "==", "<", ">", ">=", "<=", "!=" | yes |
| FilterAttribute | The attribute used to filter. | variable (for example, pKey) | yes |

## FilterFunction

The FilterFuction element defines the use of a separately defined function to use for the filtering triggered by ImageSelector in a FilterArea.

   
| Attribute | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| value | The function to use for the filter. | Function name (for example, getFilter) | yes |

## ShowSection

The `ShowSection` element displays the named section if the respective event is triggered. This element can be used in any event.

The following attribute is available for the `ShowSection` element:

   
| Attribute | Description | Values | Required? |
| --- | --- | --- | --- |
| name | The name of the section that is displayed after the event is triggered. | Any string | No |

## SelectArea

The SelectArea element defines the Area inside a MulitArea to be selected when the Event is fired. The SelectArea element can only be used if the Control which fires the evet is defined inside a MultiArea .

   
| Attribute | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| name | The name of the area inside the MultiArea. | Area name | yes |

## ValidateAndSelectArea

The ValidateAndSelectArea element defines the Area inside a MulitArea to be selected when the Event is fired. The Change of the displayed Area will wait for a Validation in the Process and will not be executed if the validation fails. The ValidateAndSelectArea element can only be used if the Control which fires the event is defined inside a MultiArea

   
| Attribute | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| name | The name of the Area inside the MultiArea. | Area name | yes |