---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 319ad899b71771bea6b0119a4fab45a76fc1da7ea8b723a8f889ca06b45d2077
title: SplitScreenPage Pattern
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_splitscreenpage_pattern.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_splitscreenpage_pattern.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d8e69d6dabc2662b0db39826b8e55b5712f0ba7a0a41a61c9fd52c2b67e2648
description: Use the SplitScreenPage pattern to divide the page into two sections, called LeftSection and RightSection.
products:
  - Consumer Goods
release: "264"
---
# SplitScreenPage Pattern

Use the SplitScreenPage pattern to divide the page into two sections, called LeftSection and RightSection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

The table lists the SplitScreenPage pattern attributes.

   
| Attribute | Description | Data Type | Required? |
| --- | --- | --- | --- |
| pagePattern | Defines the pattern of the page | String | Yes |
| leftSectionFlex | Display ratio of the left section, and required only if rightSectionFlex is defined | Boolean | No (default FALSE) |
| rightSectionFlex | Display ratio of the right section, and required only if leftSectionFlex is defined |   |   |

Here’s an example snippet of the SplitScreenPage pattern.

```markup
<UIDescription name="Call::AgendaUI" schemaVersion="0.0.0.5">
 <Page pagePattern="SplitScreenPage" leftSectionFlex="1" rightSectionFlex="1">
  <PageHeader titleBinding="ProcessContext::currentDate">
 	<SplitScreenButtons>
    	    <LeftSectionButton>
    		 <Bindings>
    		<Resource target="Text" type="Label" id="MapLabelId" defaultLabel="Map" />
      		<Resource target="Icon" type="Image" id="MapIcon" />
     		</Bindings>
    	   </LeftSectionButton>
    	    <RightSectionButton>
     		<Bindings>
     		<Resource target="Text" type="Label" id="AgendaLabelId" defaultLabel="Agenda" />
      		<Resource target="Icon" type="Image" id="AgendaIcon" />
     		</Bindings>
    	   </RightSectionButton>
   	</SplitScreenButtons>  
  </PageHeader>
  <Section sectionName="leftSection" sectionPattern="SingleAreaSection">...</Section>
  <Section sectionName="rightSection" sectionPattern="SingleAreaSection">...</Section>
 </Page>
</UIDescription>
```