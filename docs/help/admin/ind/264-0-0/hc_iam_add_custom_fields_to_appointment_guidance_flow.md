---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c163c557a9bf529ef5ebd59f8d8ee4c1bd61959158f5019236d8c32f7049e0e
title: Add Custom Fields for Provider Scheduling to the Appointment Guidance Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_iam_add_custom_fields_to_appointment_guidance_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_iam_add_custom_fields_to_appointment_guidance_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b123bf43f9b4991cb0d914bed2aaef6801ef4e6bcffef514192eff8cdbf93c14
description: Appointment Guidance leads the call center agent through a screen flow to determine the correct visit type and provider for an appointment. Use custom fields in the flow to set the filter values in the provider preferences panel of the Intelligent Appointment Management console.
products:
  - Health
release: "264"
---
# Add Custom Fields for Provider Scheduling to the Appointment Guidance Flow

Appointment Guidance leads the call center agent through a screen flow to determine the correct visit type and provider for an appointment. Use custom fields in the flow to set the filter values in the provider preferences panel of the Intelligent Appointment Management console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127073e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127073e66 ">To use Intelligent Appointment Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127073e66 ">Health Cloud Manage Appointment</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127073e66 ">To open, edit, or create a flow</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127073e66 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Before completing this task, enable Provider Search and Intelligent Appointment Management. Also, create the custom fields for Provider Search on both the record and the Care Provider Searchable Field object.

1. Add the Care Provider Searchable Fields custom fields to the Healthcare Appointment Scheduler Component.
    1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
    2. Select **Edit** next to the page that includes the Healthcare Appointment Scheduler component.
    3. In the details tab, under Search Panel Fields, select **Add Field**. Each time you click Add Field, any fields configured since the component was last updated are added. Click Add Field multiple times to see all available fields. The Add Field button becomes unavailable after all fields have been added.
    4. Drag fields into the desired display order.
2. Save and activate the Lightning page.
3. Create flow variables to output values to the provider preferences panel.
    1. From Setup, in the Quick Find box, enter Flows, and select **Flows**.
    2. Click **New Flow.**
    3. Click **Start from Scratch**, and then click **Next**.
    4. Select **Screen Flow**, then click **Create**.
    5. From the toolbox, click **Manager**.
    6. Click **New Resource**.
    7. For Resource Type, select **Variable**.
    8. For the variable API name, enter the API name of a field from the Care Provider Searchable Field object. Also enter a description.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note The API name of the flow variable must include only the field name, without the \_\_c. For example, if the Care Provider Searchable Field Name is ProviderTypeSync\_\_c, enter ProviderTypeSync.
4. Select the Data Type. Only Text, Picklist, and Multi-Select Picklist are supported. The flow sets the field’s value in the provider preferences panel depending on the field types of the Care Provider Searchable Field and the flow variable.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Care Provider Searchable Field Type</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Flow Variable Field Type</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Result</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Text</td><td class="slds-cell-wrap" style="vertical-align:top;">Text or Picklist</td><td class="slds-cell-wrap" style="vertical-align:top;">Value of the flow output is set in the panel</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Picklist</td><td class="slds-cell-wrap" style="vertical-align:top;">Text or Picklist</td><td class="slds-cell-wrap" style="vertical-align:top;">Value of the flow output is set in the panel</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Multi-Select Picklist</td><td class="slds-cell-wrap" style="vertical-align:top;">Text or Picklist</td><td class="slds-cell-wrap" style="vertical-align:top;">Multiple values are concatenated with ; for text</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Multi-Select Picklist</td><td class="slds-cell-wrap" style="vertical-align:top;">Multi-Select Picklist</td><td class="slds-cell-wrap" style="vertical-align:top;">Iterate through values in the flow to set values on the Multi-Select Picklist</td></tr></tbody></table>
5. Click **Done**.

You can now create a custom flow to use for appointment guidance and include these custom fields. In that flow, you use these variables and assign values to them that set the provider preferences filter values in the Intelligent Appointment Management console.

#### See Also

- [_Salesforce Help_: Use Custom Fields to Run Provider Search](https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_custom_fields.htm&release=264.0.0&type=5 "In addition to the standard fields in the Provider data model, you can also run searches for providers using custom fields. To use your custom fields with Provider Search, map them to custom fields in the Care Provider Searchable Field object. You can also create custom fields to set up dependent picklists to help users search more easily.")
- [_Salesforce Help_: Flow Resource: Variable](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_variable.htm&type=5&language=en_US)
- [_Salesforce Lightning Web Components Developer Guide_: Supported Data Types in Flows](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.use_flow_data_types)