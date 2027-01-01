---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e261a9b5c2fdd0f7c7d53458ffeb3dd7b2e9eac682369afa10e04f242009c784
title: Configure a Validation Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_validation_procedure_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_validation_procedure_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1c239641d2ae8cd1312a39e5a57bf451110faefc73c11da9dda2f960c725c58
description: Configure the validation procedure and compliance controls specified by the control manager.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure a Validation Procedure

Configure the validation procedure and compliance controls specified by the control manager.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d4764e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4764e69 ">To configure Process Compliance Navigator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4764e69 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

Use these sections to configure a validation procedure.

- Configure Controls: Review the status of the controls that are associated with the validation procedure. If the status of a control is Draft, configure the control and update the status to Active.
- Define Business Context: Define the input parameters for the validation procedure. The input parameter is the business context required by the controls to evaluate the criteria in the rule processor. Use a record ID, context definition context ID, or string as a business context parameter.
- Map Business Context: Map the procedure parameter that you defined in the business context to the control input variable for each control related to the validation procedure. This applies only when the implementer is an expression set or prompt template.
- Summary: Review the procedure configuration before you submit the changes.

1. From the App Launcher, find and select **Process Compliance Navigator**.
2. From the navigation bar, select **Validation Procedure**, and then select a record.
3. On the Related tab, in the Validation Procedure Version related list, select the validation procedure version name.
4. Update the Assigned Admin field to the IT Admin.
5. Save your changes.
6. Click **Configure Procedure**.
7. Configure the controls.
    1. In the Configure Controls section, select the control version.
    2. Create and configure compliance controls.
    3. Save your changes.
    4. Click **Next**.
8. Define the business context.
    1. In the Define Business Context section, click **Add Row**.
    2. Enter the procedure parameter label.
    3. Select the data type.
        
        Record ID, Context ID, or String.
    4. Save your changes.
    5. Click **Next**.
9. Map the business context.
    1. In the Map Business Context section, select a business context parameter.
    2. Save your changes.
    3. Click **Next**.
10. In the Summary section, review the validation procedure configuration and submit your changes.
    
    The compliance procedure version status changes to Configured. The control configuration is updated to Complete when the compliance control version status changes to configured.

The control manager reviews the validation procedure configuration and updates the status to active.

#### See Also

- [Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions.htm&language=en_US)
- [Context Service (POST)](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/connect_resources_create_context.htm)
- [Context Information](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/connect_responses_context_info.htm)