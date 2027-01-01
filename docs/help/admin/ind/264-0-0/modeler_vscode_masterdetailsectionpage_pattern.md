---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47462f231b6bed48d3b6cb05c6a5323a72d6668f6e94af26a0b24dff60a9c2f6
title: MasterDetailSectionPage Pattern
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_masterdetailsectionpage_pattern.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_masterdetailsectionpage_pattern.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1745dda9cc3fe67b84ca27bff3c03a969160637d0c2b47181adcf6a0e12703e6
description: Use the MasterDetailSectionPage pattern when data in one section influences data in another section. The two data sources must be linked to other data in the process context. A typical use case is a list view that contains overview data and a detail section that contains information about the selected item.
products:
  - Consumer Goods
release: "264"
---
# MasterDetailSectionPage Pattern

Use the MasterDetailSectionPage pattern when data in one section influences data in another section. The two data sources must be linked to other data in the process context. A typical use case is a list view that contains overview data and a detail section that contains information about the selected item.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

The MasterDetailSectionPage pattern has two required child sections: MasterSection and DetailSection. When the data in MasterSection changes, an event is triggered to notify DetailSection of the change.

The table lists the additional attributes for MasterDetailSectionPage.

   
| Attribute | Description | Data Type | Required? |
| --- | --- | --- | --- |
| pagePattern | Application-wide unique identifier for the contract | String | Yes |
| masterSectionFlex | Display ratio of the master section, and required only if detailSectionFlex is defined | int | Yes |
| detailSectionFlex | Display ratio of the detail section, and required only if masterSectionFlex is defined | int | Yes |
| selectFirstItemInList | Prevents the selection of the first list entry (for Tablet only) | Boolean | No |
| switchToDetail | Prevents flipping to the detail area (for Phones only) | Boolean | No |

Here’s an example snippet of the MasterDetailSectionPage pattern.

```markup
<UIDescription name="Example::MasterDetailSectionPageUI" schemaVersion="0.0.0.5" xmlns="UISchema.xsd" layoutType="blank">
 <Page pagePattern="MasterDetailSectionPage" navigation="Off" masterSectionFlex="40" detailSectionFlex="60" selectFirstItemInList="true" switchToDetail="true">
  <Section sectionName="masterSection" sectionPattern="SingleAreaSection" />
  <Section sectionName="detailSection" sectionPattern="SingleAreaSection" />
 </Page>
</UIDescription>
```