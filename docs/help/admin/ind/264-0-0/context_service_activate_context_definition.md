---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3dcecae27b0c8e12a69569bf417eab7c81b0e42f8f7bbafcda210c69c32906d
title: Activate a Context Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/context_service_activate_context_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.context_service_activate_context_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf52e21d064329bf10dc8e7b3cb7ccfaf73ba4163c4e5432f0c82da6975ac88d
description: To start using the context definition, you must first activate it. After it’s activated, your consuming application can execute various procedures using context definitions.
products:
  - Manufacturing
release: "264"
---
# Activate a Context Definition

To start using the context definition, you must first activate it. After it’s activated, your consuming application can execute various procedures using context definitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> editions for Industries clouds where Context Service is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2502e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2502e74 ">To activate context definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2502e74 ">Context Service Admin</td>

          </tr>
        </tbody>
      </table>

Before activating a context definition, verify these mapping details.

- The context definition must have at least one mapping associated with it.
- If there’s only one mapping, it must be set as the default mapping.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/images/icon_important.png)

Important

Changes made to Salesforce metadata (such as modifying Salesforce Object fields) can take up to 24 hours to reflect in a context instance.

To clear the runtime schema cache make a DELETE request to the endpoint /connect/context-runtime-schema/clear. The cache is then refreshed during the next context build request.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/images/icon_note.png)

Note You can't deactivate a context definition while it's referenced by an expression set. Remove the reference from the expression set before you deactivate the context definition.

1. From Setup, in the Quick Find box, enter Context Service, then select **Context Definitions**.
2. Choose the context definition you want to activate, click ![Arrow pointing down](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/context_service/images/context_service_down_arrow_icon.png), and then select **Activate**.

#### See Also

- [Add Context Mapping](https://help.salesforce.com/s/articleView?id=ind.context_service_add_context_mapping.htm&release=264.0.0&type=5 "To make sure that your nodes and attributes are updated with the right input data, Salesforce objects, or context definition objects, create a mapping structure for your context definition.")
- [Mapping Types](https://help.salesforce.com/s/articleView?id=ind.context_service_mapping_types.htm&release=264.0.0&type=5 "Mapping types specify where to retrieve data for your context definitions. You can map all context definitions to a source object. The source object can be a standard object, data model object, context definition object, or any other input data source that you choose. Map your definition automatically or manually.")
- [Context Service Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/context_service_overview.htm)
- [Context Service API (DELETE, GET)](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/connect_resources_context_service_runtime.htm?q=context+service)