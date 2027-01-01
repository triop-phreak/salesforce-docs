---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1b1e85c292880704f766e7086892845a1d057f6d6e23f770f557643cb739a7c
title: SingleSectionPage Pattern
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_singlesectionpage_pattern.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_singlesectionpage_pattern.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0dd5def026ceb14b7b7dc55122776c15b80806951100705a0c14172471d050d
description: The SingleSectionPage pattern describes a page with only one section, called masterSection. The entire page is visible on all devices and doesn’t split to multiple device screens. Use the SingleSectionPage pattern to display a comprehensive overview of data from different sources, such as dashboard and cockpit on a single page.
products:
  - Consumer Goods
release: "264"
---
# SingleSectionPage Pattern

The SingleSectionPage pattern describes a page with only one section, called masterSection. The entire page is visible on all devices and doesn’t split to multiple device screens. Use the SingleSectionPage pattern to display a comprehensive overview of data from different sources, such as dashboard and cockpit on a single page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

The table lists the SingleSectionPage pattern attributes.

   
| Attribute | Description | Data Type | Required? |
| --- | --- | --- | --- |
| pagePattern | Application-wide unique identifier for the contract | String | Yes |
| simpleEditorOnly | Only Simple XML is available for the contract and prevents opening contract in editor in case of unsupported features. | String | No |
| PageHeader | Defines the file name of the relevant XML schema definition | String | Yes |

Here’s an example snippet of the SingleSectionPage pattern.

```markup
<UIDescription name="Application::DashboardDecisionUI" schemaVersion="0.0.0.5" xmlns="UISchema.xsd">
 <Page pagePattern="SingleSectionPage">
<Section sectionName="masterSection" sectionPattern="DashboardSection" showInfoArea="true">
   <Bindings>
    <Resource target="LogoIcon" type="Image" id="LogoSalesforce" />
    <Resource target="AltLogoIcon" type="Image" id="EmptyImage" />
   </Bindings>
   <Area areaName="welcomeArea" areaPattern="WelcomeArea">
    <Welcome name="Welcome">
     <Bindings>
      <Resource target="Welcome" type="Label" id="welcome" defaultLabel="Welcome" />
      <Binding target="User" type="Text" binding="ApplicationContext::User.name" bindingMode="ONE_WAY" />
     </Bindings>
    </Welcome>
   </Area>
   <Area areaName="buttonGridArea" areaPattern="ButtonGridArea">
    <ImageButton name="SalesRepButton">
     <Bindings>
      <Resource target="Image" type="Image" id="MenuClipboard" />
      <Resource target="Text" type="Label" id="SalesRepDashboardId" defaultLabel="Retail" />
     </Bindings>
     <Events>
      <ButtonPressedEvent event="openSalesRepDashboard" />
     </Events>
    </ImageButton>
    <ImageButton name="PromotionApproverButton">
     <Bindings>
      <Resource target="Image" type="Image" id="MenuTag" />
      <Resource target="Text" type="Label" id="PrmApproverDashboardId" defaultLabel="TPM" />
     </Bindings>
     <Events>
      <ButtonPressedEvent event="openPromotionApproverDashboard" />
     </Events>
    </ImageButton>
   </Area>
  </Section>
 </Page>
</UIDescription>
```