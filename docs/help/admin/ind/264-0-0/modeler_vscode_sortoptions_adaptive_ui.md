---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 231e2c49d34fff1eaab6151ff5309ac22d6c35fedcb0823935b2eed3799898ba
title: SortOptions Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_sortoptions_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_sortoptions_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be18d3d0a63233cfcb32093e5b38b855c897ed005732cb56810ea75b21643c89
description: The SortOptions is an Adaptive UI-styled list-header control. It renders an interactive trigger that opens a flyout menu containing configurable sort criteria. It pairs with GroupedList and IndexBar on lookup, master-detail, and selection screens.
products:
  - Consumer Goods
release: "264"
---
# SortOptions Control

The SortOptions is an Adaptive UI-styled list-header control. It renders an interactive trigger that opens a flyout menu containing configurable sort criteria. It pairs with GroupedList and IndexBar on lookup, master-detail, and selection screens.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

## Attributes Child Elements

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| value | The programmatic key/value emitted to the application layer. | string | Yes | String token |

## Bindings and Resources

<SortOption> entries support optional display text and icons via nested <Bindings>:

    
| Target | Description | Element | Type | Required? |
| --- | --- | --- | --- | --- |
| Text | Display label rendered in the flyout menu item. Falls back to value if omitted. | <Resource> / <Binding> | Label | No |
| Icon | Icon displayed beside the sort option in the flyout. | <Resource> / <Binding> | Image | No |

## Events

SortOptions can raise a selection event to notify the container or process flow when the active sort criterion changes.

  
| Event | Raised By | Description |
| --- | --- | --- |
| SelectionChangedEvent | <SortOptions> | Triggered when a user selects an item from the sort menu flyout. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note SelectionChangedEvent emits no parameters; sorting is executed directly in the backing Business Logic or process layer using the bound process variable.

Sample XML Code

```
<UIDescription name="BusinessPartner::CustomerLookupUI" schemaVersion="2.0">
  <Page pagePattern="SingleSectionDialogPage">
    <PageHeader>
      <Bindings>
        <Resource target="title" type="Label" id="CustomerLookupTitle" defaultLabel="Select Customer" />
        <Resource target="backButtonLabel" type="Label" id="Cancel" defaultLabel="Cancel" />
      </Bindings>
    </PageHeader>

    <Section sectionName="mainSection" sectionPattern="SingleAreaSection">
      <Area areaName="customerListArea" areaPattern="SingleElementArea">
        <GroupedList name="CustomerList" indexBar="true" groupBy="Alphabet">
          <!-- Search Header -->
          <SearchField name="CustomerSearch" debounced="true">
            <SearchAttributes>
              <SearchAttribute name="Name" />
              <SearchAttribute name="CustomerId" />
            </SearchAttributes>
          </SearchField>

          <!-- Sort Configuration Flyout -->
          <SortOptions name="CustomerSortOptions">
            <Events>
              <SelectionChangedEvent event="CustomerLookup_onSortChanged" />
            </Events>
            <SortOption name="SortByName" value="Alphabet" selected="true">
              <Bindings>
                <Resource target="Text" type="Label" id="SortOption_Alphabet" defaultLabel="Sort Alphabetically" />
              </Bindings>
            </SortOption>
            <SortOption name="SortByDistance" value="Distance">
              <Bindings>
                <Resource target="Text" type="Label" id="SortOption_Distance" defaultLabel="Sort by Distance" />
              </Bindings>
            </SortOption>
          </SortOptions>

          <!-- Item Layout & Record Selection -->
          <ItemListLayout name="CustomerItemLayout">
            <!-- Row layout bindings -->
          </ItemListLayout>
          <Events>
            <ItemSelectedEvent event="CustomerLookup_onCustomerSelected" />
          </Events>
        </GroupedList>
      </Area>
    </Section>
  </Page>
</UIDescription>
```