---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c83aa40a4e999f81b0c9e9d93c355e94a87e962a20a78cbb4804d85f64f945d5
title: Configure Appointment Guidance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_iam_configure_appointment_guidance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_iam_configure_appointment_guidance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f561850ae9b8850459493fbf9947e0032a267bec9648c0640119a853cc82aee6
description: Provide call center agents or schedulers with guidance for choosing the best provider, facility, asset, and appointment slot for a patient. The Intelligent Appointment Management component includes the option to select a custom screen flow to use for Appointment Guidance.
products:
  - Health
release: "264"
---
# Configure Appointment Guidance

Provide call center agents or schedulers with guidance for choosing the best provider, facility, asset, and appointment slot for a patient. The Intelligent Appointment Management component includes the option to select a custom screen flow to use for Appointment Guidance.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85977e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85977e66 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85977e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before configuring appointment guidance, create the custom screen flow for Appointment Guidance. For more information see [Create an Appointment Guidance Flow](https://help.salesforce.com/s/articleView?id=ind.hc_iam_create_an_appointment_guidance_flow.htm&release=264.0.0&type=5 "Create a custom screen flow that guides call center agents through the process of selecting the correct visit type and resources for a patient’s appointment. After a scheduler completes the appointment guidance steps, the flow sets the visit type, field values, and search preferences for the Intelligent Appointment Management console.").

1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
2. Select **Edit** next to the page that includes the Healthcare Appointment Scheduler component.
3. Open the attributes panel by selecting the Healthcare Appointment Scheduler component.
4. In the field for Appointment Guidance Flow, select the custom appointment guidance screen flow that you created.
5. To automatically launch the flow when the page loads, select **Auto Launch Appointment Guidance**. Otherwise, call center agents visiting this page must click **Appointment Guidance**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note There’s a separate feature that is set in the Work Type Code Set Bundle object that automatically launches another flow after a visit type is selected. If the output of your Appointment Guidance flow is one such visit type, then there’s the potential for an endless loop.
6. To change the label for launching appointment guidance, enter a new name in the Label for Launching Appointment Guidance field. The default is Appointment Guidance. This field accepts custom labels in the format `{!$Label.customLabelName}`.
7. To include filter fields that are set by the custom Appointment Guidance flow and not already displayed on the provider preferences panel, select **Add Field** in the Search Panel Fields section.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Each time you click **Add Field**, any fields configured since the component was last updated are added. Click Add Field multiple times to see all the available fields. The Add Field button appears unavailable after all fields have been added.
8. **Save** the page and activate it if needed.

#### See Also

- [_Salesforce Help_: Configure Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_iam_configure_intelligent_appointment_management_component.htm&release=264.0.0&type=5 "Give schedulers the ability to schedule appointments from accounts, clinical service requests, or tasks. Select the features and fields to include in the appointment console.")
- [_Salesforce Help_: Custom Labels](https://help.salesforce.com/s/articleView?id=platform.cl_about.htm&type=5&language=en_US)