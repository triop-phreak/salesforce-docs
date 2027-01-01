---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a2003fa36ea48b7af2382946b2f2a8fd94c9e7f1f9feec933e9204edd6f8165
title: Create a UIPluginV2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_uipluginv2_contract_structure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_uipluginv2_contract_structure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efa31b5f55687f7c33e07863114a4ae0a91df0cbd061d58124cce0ed8864c4b5
description: Here's the sample contract structure of UIPluginV2.
products:
  - Consumer Goods
release: "264"
---
# Create a UIPluginV2

Here's the sample contract structure of UIPluginV2.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

```
<UIPluginV2 name="MyNewV2Plugin">
  <Interface>
    <Property id="propertyId" />
    <List id="listId">
      <Property id="ListPropertyId" />
    </List>
    <Events>
      <Event name="eventName" />
    </Events>
  </Interface>
<!-- Define the labels to be used in the js code of the UIPlugin -->
  <Labels>
    <Label id="NewUIPlugin_Data1" />
    <Label id="NewUIPlugin_Data2" />
  </Labels>
  <Libraries>
    <Library name="C3JS" />
    <Library name="D3JS" />
  </Libraries>
..<UIComponentHTML name="SampleComponentHTML"><![CDATA[
    <div> 
      <div id="chartArea_SampleChart" > </div>
    </div>
    ]]>
  </UIComponentHTML>
  <UIComponentCSS name="SampleComponentCSS" ><![CDATA[
    ]]>
  </UIComponentCSS>
  <UIComponentJS name="SampleComponentJS" ><![CDATA[
    function connectCallback() {var chart = c3.generate({ bindto: '#chartArea_SampleChart', data: { columns: [ [PluginManager.locale.labels.NewUIPlugin_Data1, 30, 200, 100, 400, 150, 250], [PluginManager.locale.labels.NewUIPlugin_Data2, 50, 20, 0, 40, 15, 25] ] } });}
    ]]>
  </UIComponentJS>
</UIPluginV2>
```

The supported sub tags for a contract structure are:

Interface (Mandatory)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note The sequence of sub tags must be in this order.

Property (Optional)

To declare binding targets to use in the user interface contract while initializing the UIPluginV2.

List (Optional)

To declare binding targets to use in the user interface contract while instantiating the UIPluginV2.

Events (Optional)

To declare event names to use in the JavaScript code defined in <UIComponentJS> tag and in user interface contract for CustomPluginEvent names.

Labels (Optional)

To define the required labels in the UIPluginV2 contract by using the `PluginManager.locale.labels.#labelid#` syntax in the JS Code. Use the Localization class to resolve the label ID to the localized text according to the current locale.

Libraries (Mandatory)

To specify the external file contracts that can be loaded and passed to the UIPluginV2. The system matches the external files using the name attribute.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note We recommend minimizing the use of libraries as it has runtime and memory implications.

UIComponentHTML (Mandatory)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note `name` attribute is mandatory

To provide static HTML in the CDATA block. This component defines the body of the HTML file loaded in the iFrame.

UIComponentCSS (Mandatory)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note `name` attribute is mandatory

To provide CSS in the CDATA block. This component gets loaded in a <style> tag of html file in the iFrame.

UIComponentJS (Mandatory)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note `name` attribute is mandatory

To provide JavaScript code in the CDATA block to make the UIPlugin dynamic. This component gets loaded in the <script> tag of HTML file in the iFrame.

## Utils Class

Here are the various sets of functions in this class:

- Functions to add helpers to the PluginManager. For example:
    
     
    | UI Plugin Code Property | UIPluginV2 Property |
    | --- | --- |
    | Utils.isDefined() | PluginManager.helpers.isDefined() |
    | Utils.createDateToday() | PluginManager.helpers.createDateToday() |
    | Utils.createDateNow() | PluginManager.helpers.createDateNow() |
- Functions to populate device information when loading the UIPlugin. The values are found in the deviceInfo object of the PluginManager. For example:
    
     
    | UI Plugin Code Property | UIPluginV2 Property |
    | --- | --- |
    | Utils.isAndroid | PluginManager.deviceInfo.isAndroid |
    | Utils.isApple | PluginManager.deviceInfo.isApple |
    | Utils.isWindows | PluginManager.deviceInfo.isWindows |
    | Utils.isPhone | PluginManager.deviceInfo.isPhone |

Complex functions that use or need third-party libraries aren’t available in PluginManager. Use the complex methods in the business logic when preparing the data for UIPlugin.

## Localization Format

The localization formats from the locale contracts are available in `PluginManager.locale.formats` in the UIPlugin. Use the `Format` properties to customize the number or date format.

Use these properties to localize the number and date format for a specific locale. To enhance the properties, specify additional properties in the locales.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note Make sure that new properties are defined for each locale that’s in use.

- DateFormats
    
     
    | UI Plugin Code Property | UIPluginV2 Property |
    | --- | --- |
    | Date | PluginManager.locale.formats.DateFormats.Date |
    | DateTime | PluginManager.locale.formats.DateFormats.DateTime |
    | Time | PluginManager.locale.formats.DateFormats.Time |
- NumberFormats
    
     
    | UI Plugin Code Property | UIPluginV2 Property |
    | --- | --- |
    | DecimalSeparator | PluginManager.locale.formats.NumberFormats.DecimalSeparator |
    | ThousandSeparator | PluginManager.locale.formats.NumberFormats.ThousandSeparator |

## UIPluginV2 in a UIDescription Contract

Here's the structure of a UIDescription containing a UIPluginV2 contract:

```
<UIDescription name="FWUIPluginV2::ShowPluginUI" schemaVersion="0.0.0.5">
  <Page pagePattern="SingleSectionPage">
    <PageHeader>
<Bindings>
        <Resource target="title" type="Label" id="TitleId" defaultLabel="UIPluginV2" bindingMode="ONE_TIME" />
      </Bindings>
    </PageHeader>
    <Section sectionName="masterSection" sectionPattern="SingleAreaSection">
      <Area areaName="mainArea" areaPattern="SingleElementArea">
        <UIPluginV2 name="MyNewUIPluginV2" uiPlugin="MyTestUIPluginV2">
          <Bindings>
            <Binding target="Title" type="Text" id="propertyId" binding="ProcessContext::testPlugin.title" bindingMode="TWO_WAY" />
            <List target="listTarget" dataSource="ProcessContext::ListData.Items[]">
              <Binding target="ListPropertyId" type="Text" binding=".b1" />
            </List>
          </Bindings>
        </UIPluginV2>
      </Area>
    </Section>
  </Page>
</UIDescription>
```

The supported subtags for a UIDescription contract are:

- Bindings (optional): To declare binding targets, which are defined in UIPlugin's Interface properties.
- Events (optional)