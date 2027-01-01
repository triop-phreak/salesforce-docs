---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1846ce71d7b26d34ca58268106f9f8b2ccb0cc33bef777599752912a2cff9101
title: MultiSectionPage Pattern
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_multisectionpage_pattern.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_multisectionpage_pattern.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de191326078b524e5c9458a6bca56c608f9feea497c5fa5d3243c62c3669733c
description: The MultiSectionPage pattern consists of two vertical sections with no dependencies between them. It dynamically displays or hides a second section with a multi-area. The MultiSectionPage pattern requires one or more sections.
products:
  - Consumer Goods
release: "264"
---
# MultiSectionPage Pattern

The MultiSectionPage pattern consists of two vertical sections with no dependencies between them. It dynamically displays or hides a second section with a multi-area. The MultiSectionPage pattern requires one or more sections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

The table lists the MultiSectionPage pattern attributes.

   
| Attribute | Description | Data Type | Required? |
| --- | --- | --- | --- |
| pagePattern | Application-wide unique identifier for the contract | String | Yes |
| masterSectionFlex | Display ratio of the master section. | int | Yes, required only if multiSectionFlex is defined. |
| multiSectionFlex | Display ratio of the multisection. | int | Yes, required only if multiSectionFlex is defined. |

Here’s an example snippet of the MultiSectionPage pattern.

```markup
<UIDescription name="Example::MultiSectionPageUI" schemaVersion="0.0.0.5" xmlns="UISchema.xsd">
 <Page pagePattern="MultiSectionPage" navigation="Off" masterSectionFlex="0" multiSectionFlex="0">
  <Section sectionName="SingleAreaSection_1" sectionPattern="SingleAreaSection" flex="2" directlyVisible="true" />
  <Section sectionName="SingleAreaSection_2" sectionPattern="SingleAreaSection" flex="1" directlyVisible="true" />
 </Page>
</UIDescription>
```