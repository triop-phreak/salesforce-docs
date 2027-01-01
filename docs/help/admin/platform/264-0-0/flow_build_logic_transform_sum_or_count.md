---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3806eea058c966093672487d34d408634c080a85ee75882d35a47e2ae5cdeb5d
title: Sum or Count Items in Collections with the Transform Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_logic_transform_sum_or_count.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_transform_sum_or_count.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 769d8d214702fc014a0358c174ffec1383b0c07a34789dd7b9f0349c43eda7ba
description: Aggregate data from a source collection to calculate the sum or count of items in that collection, and assign the result to a target data field.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Sum or Count Items in Collections with the Transform Element

Aggregate data from a source collection to calculate the sum or count of items in that collection, and assign the result to a target data field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d96365e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96365e62 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96365e62 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

Before you begin, understand the structure of your source and target data, such as whether the data contains multiple levels of collections within other collections. Mapping fields in a collection requires rules to preserve data integrity. See [Flow Element: Transform](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_transform.htm&release=264.0.0&type=5 "Select the flow resources for mapping and transforming source data to target data. You can use the Transform element in screen flows, autolaunched flows with no triggers, activation-triggered flows, and record-triggered flows.").

Count the number of items in a source collection, or add the field values on each item in the source collection to calculate their sum.

1. Add the Transform element to your flow.
    1. Edit the generated label and description if needed. Flow Builder generates them based on the element's configuration, and the API name populates based on the label.
    2. For Source Data, click the Add Resource button ![Add Resource button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_transform_add_resource.png) and select the flow resource to transform the data.
        
        Select a resource that references a collection to aggregate.
    3. For Target Data, click the Add Resource button ![Add Resource button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_transform_add_resource.png) and select the data type.
    4. If the target data is a collection, select **Allow multiple values (collection)**.
    5. For a Record or Apex-Defined data type, select the Apex class or object for the target data that the Transform element generates.
        
        For example, if you specified that the target data is a collection and that the record data type is the Account object, the Transform element generates an account collection. If you didn’t specify a collection, the target data is a single account.
2. Map the source collection to the target data field that’s a Number data type.
    1. Hover over a source collection and click the Map button ![Circled bullet](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_transform_circled_bullet_blue.png).
    2. Next to a target data field that’s a Number data type, click the Map button ![Circled bullet](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_transform_circled_bullet_blue.png).
        
        If a target field doesn’t have the Map button ![Circled bullet](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_transform_circled_bullet_blue.png), you can’t map to it. When mapping fields in a collection, the source and target fields must be at the same hierarchical level in their respective resources. See [Flow Element: Transform](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_transform.htm&release=264.0.0&type=5 "Select the flow resources for mapping and transforming source data to target data. You can use the Transform element in screen flows, autolaunched flows with no triggers, activation-triggered flows, and record-triggered flows.").
3. For Aggregate Type, select **Count** or **Sum**.
4. For Field to Transform, select the source data field on each item in the source collection to calculate the transformed value.
    
    This field is available only for the sum aggregate type.
5. Save your flow.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example

Let’s say you create a flow that retrieves data about company locations from an external system. The external data includes company locations and the number of employees per location. In the flow, you map the CompanyDetails source collection to the NumberOfLocations target data field that stores the transformed value.

![A mapping between the Location source data field and the NumberOfLocations target data field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_transform_locations_mapping.png)

You configure the Transform element to count the number of company locations.

![Aggregate panel that shows Count as the selected option for the Aggregate Type field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_transform_count.png)

Next, you map the CompanyDetails source collection to the NumberOfEmployees target data field that stores the transformed value.

![A mapping between the Employees source data field and the NumberOfEmployees target data field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_transform_employees_mapping.png)

You configure the Transform element to calculate the sum of employees for all locations.

![Aggregate panel that shows Sum as the selected option for the Aggregate Type field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_transform_sum.png)

#### See Also

- [Transform Data in a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_transform.htm&release=264.0.0&type=5 "Automate how you transform data between Salesforce and an external system using the Transform element. You can create mappings between the source and target data, or set fixed values for the target data.")
- [Transform Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_transform.htm&release=264.0.0&type=5 "Select the flow resources for mapping and transforming source data to target data. You can use the Transform element in screen flows, autolaunched flows with no triggers, activation-triggered flows, and record-triggered flows.")