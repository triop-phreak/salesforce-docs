---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e974862afd7b50cc6f498e038b82927e78b8f686bcc46c7d081cd0809f27596
title: SingleSectionDialogPage Pattern
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_singlesectiondialogpage_pattern.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_singlesectiondialogpage_pattern.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f4d4bfb29b36356f785d826a8850ea9bdfb9c6424ce246218adbf2821db354f
description: Use the SingleSectionDialogPage pattern to display a section in a popup dialog. The SingleSectionDialogage pattern allows only one section, called the masterSection.
products:
  - Consumer Goods
release: "264"
---
# SingleSectionDialogPage Pattern

Use the SingleSectionDialogPage pattern to display a section in a popup dialog. The SingleSectionDialogage pattern allows only one section, called the masterSection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

The table lists the SingleSectionDialogPage attributes.

   
| Attribute | Description | Data Type | Required |
| --- | --- | --- | --- |
| pagePattern | Defines the pattern of the page | String | Yes |
| onBackDiscard | Changes the discard handling for wizards | Boolean | No (default FALSE) |

Here’s an example snippet of the SingleSectionDialogPage pattern.

```markup
<UIDescription name="DailyReport::TimeEntryTypeUI" schemaVersion="0.0.0.5" xmlns="UISchema.xsd" layoutType="blank">
 <Page pagePattern="SingleSectionDialogPage">
  <PageHeader>
   <Bindings>
	<Resource target="title" type="Label" id="TimeEntryTypeLookupTitleId" defaultLabel="TimeEntry Type" />
   </Bindings>
  </PageHeader>
  <Section sectionName="masterSection" sectionPattern="SingleAreaSection">
   <Area areaName="mainArea" areaPattern="SingleElementArea">
 <GroupedList name="TemplateList" indexBar="true" searchable="true" dataSource="ProcessContext::TemplateList.Items[]">
     <Items name="Items" itemPattern="TimeEntryTypeOverviewItem">
      <Bindings>
       <Binding target="Id" type="Text" binding=".id" bindingMode="ONE_WAY" />
       <Binding target="Name" type="Text" binding=".text" bindingMode="ONE_WAY" />
      </Bindings>
      <ItemListLayout>
       <Col>
        <Row layoutType="itemTitle" bindingId="Name" />
       </Col>
      </ItemListLayout>
     </Items>
     <Events>
      <ItemSelectedEvent event="itemSelected">
       <Params>
        <Param name="pKey" value=".pKey" />
        <Param name="id" value=".id" />
        <Param name="text" value=".text" />
       </Params>
      </ItemSelectedEvent>
     </Events>
     <SearchAttributes></SearchAttributes>
    </GroupedList>
   </Area>
  </Section>
 </Page>
</UIDescription>
```