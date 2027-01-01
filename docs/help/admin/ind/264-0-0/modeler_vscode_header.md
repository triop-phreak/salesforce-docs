---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12b5491e7a0c5580284b0067723f67caa54903d66c5e39d3c4048174793cb9e8
title: HeaderLine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_header.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_header.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2697d49cbffe2d1152fac594b2de781bc4d97284126f95cc1c9c37976119458
description: The HeaderLine element indicates a new control section. HeaderLine is optional, and you can use it only one time on a page. It can contain any number of image buttons and dropdowns.
products:
  - Consumer Goods
release: "264"
---
# HeaderLine

The HeaderLine element indicates a new control section. HeaderLine is optional, and you can use it only one time on a page. It can contain any number of image buttons and dropdowns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

HeaderLine is a child element of Page.

```markup
<UIDescription name="Test::SingleSectionUI" schemaVersion="0.0.0.5" xmlns="UISchema.xsd">
  <Page pagePattern="SingleSectionPage">
    <HeaderLine name="Header">
      <ImageButton name="testImage">
      </ImageButton>
      <Dropdown name="testDropdown">
      </Dropdown>
    </HeaderLine>
    <Section sectionName="singleAreaSection" sectionPattern="SingleAreaSection">
      <Area areaName="singleElementArea" areaPattern="SingleElementArea">
        <BreadCrumbControl name="" searchBarPlacement="HeaderLine" >
        </BreadCrumbControl>
      </Area>
    </Section>
  </Page>
</UIDescription>
```