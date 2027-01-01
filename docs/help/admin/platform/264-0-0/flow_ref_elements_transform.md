---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 758d3e20212efc2211503f8d84fdac1ab883db23bbdcbc5ea8d1a53c34d4e681
title: Transform Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_transform.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_transform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee4212dfad9164973cb9012e42c64ae09cf127fbd59d183d72b5c9fdcd0a5d45
description: Select the flow resources for mapping and transforming source data to target data. You can use the Transform element in screen flows, autolaunched flows with no triggers, activation-triggered flows, and record-triggered flows.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Transform Element

Select the flow resources for mapping and transforming source data to target data. You can use the Transform element in screen flows, autolaunched flows with no triggers, activation-triggered flows, and record-triggered flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

Use the Transform element to create multiple records from a collection of records without a loop. The element maps each record in the source collection to a record in the target collection. For example, map the products on an opportunity to assets, and then use one Create Records element to save them all.

See the Transform element in action in [Create Asset Records for All Products in a Collection Flow Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_create_assets_from_closed_deal.htm&release=264.0.0&type=5 "Turn the products on an opportunity that's Closed Won into assets, by using a record-triggered flow with a transform element. No loop required.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195072e75">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195072e78">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d195072e75 "><strong class="uicontrol">Source Data</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195072e78 ">
              <p>The data to transform.</p>
              <ul>
                <li>Resource—Flow resources that are available to the flow. You can add multiple
                  resources.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d195072e75 "><strong class="uicontrol">Target Data</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195072e78 ">
              <p>The data after it’s transformed</p>
              <ul>
                <li>Allow multiple values (collection)—Select if the target data is a collection. The
                  source data must contain one or more collections.</li>
                <li>Apex Class—The Apex class to use for the target data structure.</li>
                <li>Data Type—The data type of the flow resource for the target data.</li>
                <li>Object—The object to use for the target data structure.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d195072e75 "><strong class="uicontrol">Formula</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d195072e78 ">
              <p>The formula expression that transforms the data. The formula expression can:</p>
              <ul>
                <li>Set a fixed value for the target data field.</li>

                <li>Reference up to two source collections that are nested within one another. For
                  example, a source data field contains collection A, which contains collection B.
                  The formula expression can reference additional flow resources as source data if
                  the flow resources don’t reference a collection.</li>

              </ul>
              <p style="margin-bottom:0;">The formula result must be compatible with the data type of the target
                field. In the formula, the [$EachItem] merge field syntax represents each item in
                a collection. For example, the merge field references a collection of orders, and
                each order item has a Customers field. Each Customers field contains a Name field:
                {!Orders[$EachItem].Customers[$EachItem].Name}</p>
            </td>

          </tr>
        </tbody>
      </table>

## Usage

To use the Transform element, understand these general limitations.

- When you transform a collection, the transformation can’t include sorting or filtering data. To filter or sort a collection, you can use the Collection Filter or Collection Sort element in the flow instead.
- Viewing the debug details of the source and target data in a rich and interactive format is supported only for autolaunched and record-triggered flows.
- When the resource for target data is an Apex class from an external service registration, the debug details in Flow Builder show modified field names.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note When an external service is registered, Salesforce creates an Apex class that stores the input and output of the service.
    
    - If a field uses a reserved name, **z0** is prepended to the field name, for example, **z0type**. When the flow calls out to the external service, the original field name—in this example, type—is used. See [Apex Reserved Keywords](https://help.salesforce.com/s/articleView?id=platform.external_services_schema_def_apex_reserved_keywords.htm&language=en_US).
    - Fields that append **\_set**, such as **name\_set**, are added automatically to the dynamic Apex class. The fields appear only in the flow debug details and when you inspect the dynamic Apex class. See [External Service Registrations in Apex](https://help.salesforce.com/s/articleView?id=platform.external_services_apex_registrations.htm&language=en_US).
- Accessing related records via lookup fields on standard, custom, and external objects isn’t supported.
- Data graphs are supported in segment-triggered flows and automation event-triggered flows with data graph triggers.
- A collection on a data graph isn’t supported. For example, the Transform element can’t aggregate a collection on a data graph.

When you use these screen components and data types, understand these limitations.

- The flow resource for the source or target data doesn’t support the Checkbox Group, Picklist, and Choice Lookup screen components.
- The flow resource for the source data doesn’t support screen flow components that are primitive data types, including Boolean, Currency, Data, DateTime, Number, String, and Time. For example, the source data doesn’t support Checkbox, Date, Datetime, Long Text Area, Display Text, Radio Button, and Text screen components.

Understand these rules that preserve the integrity of the data structure in collections.

- When mapping a field in a source collection to a field in the target collection, both collections must be at the same hierarchical level in their respective resources. For example, the collection A in the source data and collection A in the target data aren’t within any other collections. Because they’re both the top collections in their respective resources, you can map fields between them.
- Before you map a field in a collection that’s within another collection, map the field in the parent collection. For example, the flow resources for the source and target data each contain collection A, which has the same data structure. Collection A contains collection B. Before you map fields in collection B, map a field in collection A, and then map a field in collection B.
    
    ![In the Transfom element, mappings that show a source collection and a target collection with a nested collection in each](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_transform_collection_scoping_example.png)

At run time, if a target data field isn’t mapped or is null, it’s removed from the flow resource that’s generated from the Transform element.

Review these limitations for a join transformation.

- A collection that’s within another collection can’t be joined.
- To map a source field with a target field, both fields must be the same data type. For example, if the source field is an Apex-defined data type, then the target field must be the same Apex-defined data type.
- Each selected field to join can only map to one target field in the target collection.
- If you remove or modify a source collection or source field that’s already selected or mapped in a join transformation, then the join transformation becomes invalid.
- A join transformation includes only one target collection. When you have multiple join transformations, each one includes its own unique target collection.
- If you map a target collection in a join transformation, the target collection is unavailable for other mappings outside the join transformation.
- Data graphs aren’t supported.

To avoid exceeding the Apex CPU limit with a join transformation, review these guidelines. You can check the debug logs to see how much CPU time is taken by each transform element.

- For flow paths that run immediately, limit each source collection to contain fewer than 700 records.
- For flow paths that run on a schedule or asynchronously, limit each source collection to contain fewer than 1,500 records.
- When a collection contains fewer than 600 records in each source collection, map 200 or fewer source fields to target fields.

## Limits

- The Transform element supports mapping up to one nested collection.
- A field on an Apex-defined flow resource can reference up to 10 levels of Apex-defined fields within it. For example, the Name field on CollectionA is the first level. A field on CollectionB is the second level, and so on.
    
    ![Target data structure that shows the Name field on CollectionA](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_transform_collection_nesting_example.png)
- Debug details show up to 20 records in a collection.
- In the Transform element, a formula expression can contain up to 255 characters. Characters that exceed 255 are truncated. To enter more than 255 characters in a formula expression, you can create a formula resource in the flow. The formula resource can exceed 255 characters in its formula expression. In the Transform element, you can select the formula resource when you use a formula to transform data.

#### See Also

- [Transform Data in a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_transform.htm&release=264.0.0&type=5 "Automate how you transform data between Salesforce and an external system using the Transform element. You can create mappings between the source and target data, or set fixed values for the target data.")
- [Sum or Count Items in Collections with the Transform Element](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_transform_sum_or_count.htm&release=264.0.0&type=5 "Aggregate data from a source collection to calculate the sum or count of items in that collection, and assign the result to a target data field.")
- [Join Collections in a Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_logic_transform_join.htm&release=264.0.0&type=5 "Combine source collections from related flow resources into one target collection.")
- [Create Asset Records for All Products in a Collection Flow Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_create_assets_from_closed_deal.htm&release=264.0.0&type=5 "Turn the products on an opportunity that's Closed Won into assets, by using a record-triggered flow with a transform element. No loop required.")