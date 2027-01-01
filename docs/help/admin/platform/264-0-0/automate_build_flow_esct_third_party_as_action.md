---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 012b1caa88f37ac173fdbc6a091511228f87be3c626234618d1dc505a5566db5
title: Create a Flow with a Connector as an Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_build_flow_esct_third_party_as_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_build_flow_esct_third_party_as_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc47912da73cd8c000be747805b14a5615bfef7c0afe0ce6607498074970457b
description: "To integrate your flow with an external system, add MuleSoft for Flow: Integration connectors as actions to all existing flow types. You can add connectors to flows that trigger external system changes, records, schedules, Data Cloud-triggered flows, or autolaunched flows."
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create a Flow with a Connector as an Action

To integrate your flow with an external system, add MuleSoft for Flow: Integration connectors as actions to all existing flow types. You can add connectors to flows that trigger external system changes, records, schedules, Data Cloud-triggered flows, or autolaunched flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the MuleSoft for Flow: Integration add-on. Exceptions are segment-triggered flows, activation-triggered flows, and broadcast flows, which don't require the MuleSoft for Flow: Integration add-on. <strong>Professional</strong> Edition requires the API access add-on. To purchase an add-on, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">MuleSoft for Flow: Integration features used with Agentforce require the Foundations or Agentforce 1 edition. To purchase these editions, contact your Salesforce account executive.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You can edit or delete connections only in the Automation app.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d264473e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d264473e80 ">To create, view, edit, and delete MuleSoft for Flow: Integration
              connections:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d264473e80 ">Manage Integration Connections</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d264473e80 ">To open, edit, create, activate, or deactivate a flow using all flow types,
              elements, and features available in Flow Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d264473e80 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d264473e80 ">To create and edit External System Change-Triggered flows in the Automation
              app, regardless of sharing settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d264473e80 ">
              <p>Manage Flow</p>
              <p>OR</p>
              <p>Create or Edit Flows</p>
              <p>AND</p><a name="automate_build_flow_esct_third_party_as_action__d5047e299"><!-- --></a>
              <ul id="automate_build_flow_esct_third_party_as_action__d5047e299">
                <li>View Flows </li>

                <li>View All Non-Admin Flows </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d264473e80 ">To create and edit External System Change-Triggered flows owned by or shared
              with you with Read/Write access in the Automation app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d264473e80 ">
              <p>Create or Edit Flows</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Flows</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d264473e80 ">To use MuleSoft for Flow: Integration templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d264473e80 ">
              <p>Create or Edit Flows</p>
              <p>OR</p>
              <p style="margin-bottom:0;">View Flows</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d264473e80 ">To use MuleSoft for Flow: Integration templates as a non-System Admin:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d264473e80 ">App Framework Manage Template</td>

          </tr>
        </tbody>
      </table>

## Create a Flow from Scratch

Create a flow that uses an external system as an action.

1. In the Automation app, select the **Flows** tab, and then click **New**.
2. Select one of these [flow types](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_type.htm&release=264.0.0&type=5 "A flow's type determines which elements and resources you can add and how you can distribute the flow. For example, embed a screen flow on a page to gather information from visitors. Alternatively, distribute an autolaunched flow with a custom button that users select to run the flow in the background. Similarly, you can add a Custom Error element only in a record-triggered flow, whereas you can add a Choice resource type only in a screen flow."):
    
    - Autolaunched Flow
    - Contact Request Flow
    - Individual-Object Linking Flow
    - Platform Event-Triggered Flow
    - Recommendation Strategy (Next Best Action NBA)
    - Record Triggered Flow
    - Schedule Triggered Flow
    - Screen Flows
    - User Provisioning Flow
    
    The flow opens in Flow Builder.
3. If necessary, configure the Start element or trigger.
    
    If you selected **Record-Triggered Flow**, when you configure the Start element, turn on the [**Add Asynchronous Path**](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_scheduled_path.htm&release=264.0.0&type=5 "Use scheduled paths in record-triggered flows to run some elements on a different path at a scheduled time. You can base the scheduled time on the record-triggering event or on a date or date/time field in the record.") option. Updating the record requires the user to have the Manage Integration Connections permission.
4. Add and configure the action.
    1. Click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/flow_plus_icon.png) and then select **Action.**
    2. In the Search Actions panel, select **Connectors**.
    3. Select a [third-party connector](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_connectors.htm&release=264.0.0&type=5 "Use MuleSoft for Flow: Integration connectors in your flows for no-code connectivity to external systems. Each external system that connects to Flow Builder behaves in different ways depending on how the external system stores the information that you want to retrieve and manipulate. Review each connector's reference page to understand which triggers and actions are available.") and choose from its actions.
    4. Fill out the required fields for that action.
    5. [Create a new connection](https://help.salesforce.com/s/articleView?id=platform.automate_ala_connections_create_connection.htm&release=264.0.0&type=5 "Create a connection to an external system in the Automation app.") or use an existing connection.
        
        A connection test runs automatically.
5. In **Set Input Values for the Selected Action**, select a value for each field.
    
    An input value can be a [primitive data type](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_primitives.htm) or an [object data type](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes.htm). If an input value is an object data type, you can configure any of the fields on the object. Required input fields are selected by default; however, you can select more fields to include in your input values.
6. In the Body section, to select fields to map, click **Select Fields**. After you select the necessary fields to map, click **Done**.
7. Map the fields.
    
    To create and manage reusable value maps, see [Create and Manage Value Maps](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_manage_value_maps.htm&release=264.0.0&type=5 "Create, update, and delete value maps from the Global Flow Resources page to reuse mapping logic across flows.").
    
    - For simple mappings, you can use Inline View by using the Friendly Resource Picker.
    - Complex mappings, such as lists, requires the use of Transform View. Mappings from Inline View persist when you swap to Transform View. See [Transform Data in Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_transform.htm&release=264.0.0&type=5 "Automate how you transform data between Salesforce and an external system using the Transform element. You can create mappings between the source and target data, or set fixed values for the target data."). To apply value mapping in Transform, see [Use a Value Map in Transform](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_manage_value_maps.htm&release=264.0.0&type=5 "Apply a value map in Transform to translate input values before writing them to a target field.").
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_tip.png)
    
    Tip
    
    To make sure that the flow continues after a brief pause, add a [Wait for Amount of Time](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_wait_for_amount_of_time.htm&type=5&language=en_US) element to your flow after a Create, Update, or Delete action. By selecting **1 Minute** in the Amount of Time field, you make sure that the system processes changes before the third-party action proceeds.
8. Optionally, select **Show advanced options** to see if a new version of the connector is available.
9. Save, test, debug, and activate the flow.

## Create a Flow from a Template

Use a pre-built template that uses an external system as an action.

1. Choose how to access the flow templates.
    - Select the **Integrations** tab and select a [third-party connector](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_connectors.htm&release=264.0.0&type=5 "Use MuleSoft for Flow: Integration connectors in your flows for no-code connectivity to external systems. Each external system that connects to Flow Builder behaves in different ways depending on how the external system stores the information that you want to retrieve and manipulate. Review each connector's reference page to understand which triggers and actions are available.") from the **Get Started with Connectors** section.
    - Select the **Flows** tab, and then click **New**, and then click **Triggered Automations**.
2. Select a template and click **Next**.
3. Enter values for **Label**, **API Name** and **Field API Name**.
4. Optionally, set custom fields.
5. Click **OK**.
    
    The flow opens in Flow Builder. The template has a pre-built flow that offers a starting point with established logic and field mappings. Your flow has errors until you [configure your connections](https://help.salesforce.com/s/articleView?id=platform.automate_ala_connections_create_connection.htm&release=264.0.0&type=5 "Create a connection to an external system in the Automation app."). Customize the other elements in your template to your specific needs.
6. Save, test, debug, and activate the flow.

#### See Also

- [Automated Flow Testing](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_record_data_cloud_triggered.htm&release=264.0.0&type=5 "Understand assertions, flow versions, and test data before you set up an automated test scenario through Test Mode or for a Data Cloud-triggered flow.")
- [Test or Troubleshoot Flows with the Flow Builder Debugger](https://help.salesforce.com/s/articleView?id=platform.flow_test_debug.htm&release=264.0.0&type=5 "For flows that don't use Test Mode, use the Debug option to test or troubleshoot the flow. Review step-by-step details of how the flow runs and the path it takes.")
- [Activate or Deactivate a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_activate.htm&release=264.0.0&type=5 "You can activate or deactivate a flow from the Automation app Flows tab or the Flow Builder canvas.")