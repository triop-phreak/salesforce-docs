---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1ae98e0182d5e92d855664b18f1a4d5b29018db9803cac1e1489490682df438
title: Grouped List Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ui_contract_groupedlist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contract_groupedlist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 375f1f5591257a54d4050f54080f08c347b7a30879b897d17f86eacea983dad6
description: Organize items within a list by grouping and sorting them in a GroupedList element. For example, group products based on a product group or brand in an order.
products:
  - Consumer Goods
release: "264"
---
# Grouped List Control

Organize items within a list by grouping and sorting them in a GroupedList element. For example, group products based on a product group or brand in an order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The `GroupedList` element defines a UI control that lets you sort and group elements. The list also lets you to search for one or multiple elements in the list. The `GroupedList` element has a single item child, which can be of any type that’s available for list items and use any list item pattern.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note

To experience the adaptive version of this feature, see [GroupedList Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_groupedlist_adaptive_ui.htm&release=264.0.0&type=5 "GroupedList manages list presentation, categorization, dynamic header counts, mandatory indicator prefixes, and row selection markers.").

## Attributes

These attributes are available in the `GroupedList` element:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74453e105">Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74453e108">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74453e111">Values/Pattern</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74453e114">Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e105 ">name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e108 ">Unique name of this list.</td>

            <td data-label="Values/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e111 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e114 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e105 ">searchable</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e108 ">Determines whether the search bar is visible. Use the search bar to search for
              an item within a grouped list. Default is true, the search bar is visible.</td>

            <td data-label="Values/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e111 "> Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e114 ">No, defaults to true</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e105 ">groupBy</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e108 ">Defines the attribute that all list entries must have, which is used for
              grouping. Mandatory if you use the <code>sortInsideGroupBy</code> or
              <code>DynamicallySortInsideGroupBy</code> setting.
            </td>

            <td data-label="Values/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e111 ">Any attribute of the attached data</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e114 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e105 ">sortBy</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e108 ">Defines the attribute that is used to sort the items within a group.</td>

            <td data-label="Values/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e111 ">Any attribute of the attached data</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e114 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e105 ">dataSource</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e108 ">Defines the data linked to the list.</td>

            <td data-label="Values/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e111 ">Any data resource</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e114 "> Yes</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e105 ">master</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e108 "> Specifies the GroupedList as Master Control in a
              <code>MasterDetailSectionPage</code> layout.
            </td>

            <td data-label="Values/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e111 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e114 ">No, defaults to false</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e105 ">direction</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e108 ">Defines the direction of the alphanumeric sorting order in ascending or
              descending order.</td>

            <td data-label="Values/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e111 ">String (ASC or DESC)</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e114 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e105 ">flex</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e108 ">Enables the Flex List feature if the value is set to true. When you enable Flex
              List, pagination is disabled and the maximum configured value of list items are
              shown.</td>

            <td data-label="Values/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e111 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e114 ">No, defaults to false</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e105 ">indexBar</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e108 ">Defines whether the list contains an index bar.</td>

            <td data-label="Values/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e111 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e114 ">No, defaults to false</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e105 ">hasBorder</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e108 ">Defines whether the list has a border. Lists are shown without border by
              default.</td>

            <td data-label="Values/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e111 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e114 ">No, defaults to false</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e105 ">numberPadDefaultField</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e108 "> Specifies the stepper field name of the underlying list item within the
              Datasource contract. The stepper field value is used when a user taps the Next or
              Previous button in the number pad to place input cursor focus in the specified
              field.</td>

            <td data-label="Values/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e111 ">Any attribute of the LI within the Datasource contract of type Stepper.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e114 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e105 ">showPreviousNextEnter</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e108 ">
              <p>Defines if the Previous, Next, and Enter buttons are displayed when the number
                pad is opened in the grouped list. Possible values are: true and false.</p>
              <ul>
                <li>true: the Previous, Next, and Enter buttons are displayed.</li>

                <li>false: the Previous, Next, and Enter buttons are hidden.</li>

              </ul>
            </td>

            <td data-label="Values/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e111 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e114 ">No, defaults to false</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e105 ">sortInsideGroupBy</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e108 ">Defines the list item member name to sort the list items in a group.</td>

            <td data-label="Values/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e111 ">Attributes of the bound list of the group</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e114 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e105 ">sortDirectionInGroup</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e108 ">Defines the direction of the alphanumerical sorting order.</td>

            <td data-label="Values/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e111 ">String (ASC or DESC)</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e114 ">Mandatory, if <code>sortInsideGroupBy</code> or
              <code>DynamicallySortInsideGroupBy</code> is used.
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e105 ">itemAnimation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e108 ">
              <p>If the flex attribute is enabled in a GroupedList or BreadCrumbControl list,
                use this attribute to enable the slide in or slides out feature of the list items.
                This attribute uses these values:</p>
              <ul>
                <li>rightToLeft: The list items slide in or slide out from right to left in the
                  screen.</li>

                <li>leftToRight: The list items slide in or slide out from left to right in the
                  screen.</li>

                <li>none: The list items don’t slide in or slide out in the screen.</li>

              </ul>
              <p style="margin-bottom:0;">The screen mentioned in the preceding list refers to the list-driven screens
                like the questionnaire screen or a survey screen.</p>
            </td>

            <td data-label="Values/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e111 "><code>rightToLeft</code> OR <code>leftToRight</code> OR
              <code>none</code>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e114 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e105 ">onItemDisclosure</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e108 ">needs info</td>

            <td data-label="Values/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e111 ">Boolean</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e114 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e105 ">searchBarPlacement</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e108 ">
              <p>Use this setting to position the search bar of a list . For example, in the
                header
                line.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;GroupedList name="tourDocumentsList" master="true" dataSource="ProcessContext::TourDocumentsList.items[]" searchBarPlacement="HeaderLine" searchable="true"&gt;</code></pre>
            </td>

            <td data-label="Values/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e111 ">String</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d74453e114 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

If the property `indexBar` is set to true, an Index Bar component is shown as an overlay on the right side of the list. It contains the symbol # for numeric entries and the letters from A to Z. Tapping on or swiping over one of the entries on the Index Bar takes the user to the first group in the `GroupedList`, which starts with the selected letter. If no group is found, the list will scroll to the best matching previous entry. Depending on the sort order of the groups, this can be the next one in alphabetical order or the previous one in alphabetical order.

```
<GroupedList name="OverviewList" searchable="true" groupBy="grouping1" master="true" dataSource="ProcessContext::OverviewList.Items[]" indexBar="true">
    <SearchAttributes>
        <SearchAttribute name="SearchAttribute1" />
        <SearchAttribute name="SearchAttribute2" />
        <SearchAttribute name="SearchAttribute3" />
    </SearchAttributes>
    <Items name="Items" itemPattern="OverviewListPattern">
        <ItemListLayout>
            <Default>
                <Col>
                    <Row layoutType="itemIdentifier" bindingId="Name" />
                    <Row layoutType="itemSecondary" bindingId="LastName" />
                </Col>
              </Default>
        </ItemListLayout>
        <Bindings>
            <Binding target="Name" type="Text" binding=".name" bindingMode="ONE_WAY" />
            <Binding target="LastName" type="Text" binding=".lastName" bindingMode="ONE_WAY" />
        </Bindings>
    </Items>
    <Events>
        <ItemSelectedEvent event="itemSelected" resetMultiAreas="true">
            <Params>
                <Param name="pKey" value=".pKey" />
            </Params>
        </ItemSelectedEvent>
    </Events>
</GroupedList>
```

## Sub Elements

The `GroupedList` element can contain the following sub elements:

- Bindings
- Events
- Items
- SearchAttributes
- Textbar

## Bindings

The `Bindings` element consists of the `Resource` and `Binding` elements. The `GroupedList` control supports a `DynamicallyGroupBy` binding that allows you to change grouping attribute of the grouped list dynamically during runtime in Consumer Goods Cloud offline mobile app. A `GroupedList` can either contain the `groupBy` attribute or the `DynamicallyGroupBy` binding. If both are present, then a validation error appears when the contract is built.

Similarly, `GroupedList` control also supports the `DynamicallySortBy` and `DynamicallySortInsideGroupBy` binding targets that allow you to dynamically switch to the attribute that sorts the list items inside the group.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note The dynamic approach of using the bindings can’t be used in parallel with the static attributes `sortBy` or `sortInsideGroupBy`. Only one of the two options is allowed.

The order precedence of the sort attributes is listed here:

- sortBy (highest precedence)
- groupBy
- sortInsideGroupBy (lowest precedence)

The order specified in the preceding list ensures that the `sortBy` attribute first sorts the groups and then the attribute `sortInsideGroupBy` sorts the data within the groups. In Consumer Goods Cloud Mobile App Framework, if a binding (`DynamicallySortBy`,`DynamicallySortInsideGroupBy`, or `sortInsideGroupBy`) value is null or can’t be found in the list item of the group, then no sorting is performed and a warning message is logged.

## Sample Code

Grouping

```
<Bindings>
    Binding target="DynamicallyGroupBy" type="Text" binding="ProcessContext::MyBo.myGroupAttribute"/>
</Bindings>
```

Sorting

```
<Bindings>
    <Binding target="DynamicallySortBy" type="Text" binding="ProcessContext::MyBo.mySortAttribute"/>
    <Binding target="DynamicallySortInsideGroupBy" type="Text" binding="ProcessContext::MyBo.mySortAttributeInsideTheGroups"/>
</Bindings>
```

## Events

The `GroupedList` control supports these events. For more details about the `Events` element, see Events.

  
| Event Name | Event Trigger | Required |
| --- | --- | --- |
| SwipeEvent | This event is triggered when an app user performs a swipe gesture to change tab pages or change week or day in a call calendar using the horizontal swipe gesture. | No |
| ItemSelectedEvent | This event is triggered when an app user taps a list item. | No |
| ContextOpeningEvent | This event is triggered when a context menu is pops up. | No |
| ContextSelectedEvent | This event is triggered when an item from a context menu is selected. | No |
| ListButtonPressedEvent | This event is triggered when an application user taps a button (short press) in a list item. | No |
| LongPressMenuOpeningEvent | This event is triggered before the context menu opens on long press of a button. This also allows business logic to customize the list contents of the data source. | No |
| LongPressMenuSelectedEvent | This event is triggered when an app user taps a context menu option of a button in a list. | No |

## Search Attributes

Search attributes simply define which attributes of the underlying datastructure of your list are searchable or used in the quick filter. The SearchAttributes element is a container for all defined search attributes. The following list controls define SearchAttributes if they support searching for one or more elements in the list.

- GroupedList
- MultiSelectionGroupedList
- BreadCrumbControl
- MultiSelectionBreadCrumbControl
- CockpitList
- GroupedButtonList

You can define search attributes for a grouped list when searchable is set to true. Define the name attribute for each search attribute.

   
| Attribute | Description | Values/Pattern | Required |
| --- | --- | --- | --- |
| name | Unique name of the search attribute. If you set the searchable attribute of a list to true, ensure that at least one SearchAttribute is defined. | String | No |

```
<SearchAttributes>
  <SearchAttribute name="Name" />
  <SearchAttribute name="MainAddress" />
  <SearchAttribute name="CustomerId" />
</SearchAttributes>
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example

If a product list contains name and ean, then define these as searchable:

```
<SearchAttributes>
  <SearchAttribute name="ean" />
  <SearchAttribute name="name" />
</SearchAttributes>
```

when you search through these list items

- ean=991, name=Cola
- ean=988, name=Fanta

- Quick search with “C” will return Cola
- Quick search with “9” will return Cola and Fanta because 9 is present in ean of both products
- Quick search with “8” will return Fanta

## GroupedList Sample Code

```
<!-- left out details for brevity -->
        <GroupedList name="CustomerList" groupBy="grouping1" sortBy="distance" indexBar="true" searchable="true" dataSource="ProcessContext::CustomerList.Items[]">
          <Items name="Items" itemPattern="CustomerLookupItem">
            <Bindings>
              <Binding target="Name" type="Text" binding=".name" bindingMode="ONE_WAY" />
              <Binding target="MainAddress" type="Text" binding=".mainAddress" bindingMode="ONE_WAY" />
              <Binding target="Distance" type="Text" binding=".distanceText" bindingMode="ONE_WAY" />
            </Bindings>
            <ItemListLayout>
              <Col>
                <Row layoutType="itemIdentifier" bindingId="Name" />
                <Row layoutType="itemSecondary" bindingId="MainAddress" />
              </Col>
              <Col width="2em">
                <Row layoutType="itemValue" bindingId="Spacer" />
              </Col>
              <Col align="right">
                <Row layoutType="itemIdentifier pull-right" bindingId="Distance" />
              </Col>
            </ItemListLayout>
          </Items>
          <Events>
            <ItemSelectedEvent event="itemSelected">
              <Params>
                <Param name="pKey" value=".pKey" />
                <Param name="name" value=".name" />
                <Param name="substitutedUsrPKey" value=".substitutedUsrPKey" />
                <Param name="subValidFrom" value=".subValidFrom" />
                <Param name="subValidThru" value=".subValidThru" />
                <Param name="isManagedCustomer" value=".managed" />
                <Param name="managementRelationValidFrom" value=".managementRelationValidFrom" />
                <Param name="managementRelationValidThru" value=".managementRelationValidThru" />
              </Params>
            </ItemSelectedEvent>
          </Events>
          <SearchAttributes>
            <SearchAttribute name="Name" />
            <SearchAttribute name="MainAddress" />
            <SearchAttribute name="CustomerId" />
          </SearchAttributes>
        </GroupedList>
```

```
<GroupedList name="GroupedListCtrl" searchable="true" groupBy="groupBy" sortBy="sortBy" master="true" numberPadDefaultField = "quantity" showPreviousNextEnter = "true"  dataSource="dataSource" direction="ASC" indexBar="true" hasBorder="true" onItemDisclosure="true">
  <SearchAttributes>
    <SearchAttribute name="SearchAttribute1" /> 
  </SearchAttributes>
  <Items name="Items" itemPattern="itemPattern">
    <ItemListLayout>
      <xml />  
    </ItemListLayout>
    <Bindings>
      <Binding target="ListAttribute1" type="Text" binding="binding" bindingMode="ONE_WAY" /> ... <Binding target="ListAttribute1" type="Dynamic" binding="binding" bindingMode="ONE_WAY" typeField="typeField" toggleId="DomAnaDeploymentStatus" />              
    </Bindings> 
  </Items>  
</GroupedList>
```

## Sample Process Contract - Swipe Event

```
<Action name="Swipe_Decision" actionType="DECISION" parameter="Event.direction">
        <Case value="left" action="MoveToNextDay" />
        <Case value="right" action="MoveToPrevDay" />
        <CaseElse action="ShowCalendarView_Decision" />
</Action>
```

- **[TextBar Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contract_groupedlist_textbar.htm&release=264.0.0&type=5)**  
    Use TextBar to define additional information, which acts as an aid for the app user to perform the necessary tasks related to the list. TextBar is rendered at the top of the GroupedList and above the SearchBar.