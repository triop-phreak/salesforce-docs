---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dad6e23e145b829fd71e3f50421036a810406360859050ebcddb2dc540da88d4
title: Check Account Utilization by Configuring Provider Activity Measure Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_check_account_utilization_provider_activity_measure_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_check_account_utilization_provider_activity_measure_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c6828a964ed61bf53dd56f482a892ffc8377f3003a5b0f8a47b960da5cae8bf
description: To evaluate an account's utilization count, configure a provider activity measure type for the Managed Event Participant activity object. Use the criteria JSON to set the filter criteria and sort records into different utilization buckets. Choose how you want the system to handle accounts that are at limit or exceed limit by specifying the alert type. You must follow the JSON structure in the sample code.
products:
  - Life Sciences
release: "264"
---
# Check Account Utilization by Configuring Provider Activity Measure Types

To evaluate an account's utilization count, configure a provider activity measure type for the Managed Event Participant activity object. Use the criteria JSON to set the filter criteria and sort records into different utilization buckets. Choose how you want the system to handle accounts that are at limit or exceed limit by specifying the alert type. You must follow the JSON structure in the sample code.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d149286e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149286e68 ">To create provider activity measure types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149286e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the top-right corner of the page, click ![Gear](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_settings_icon_width_20px.png) and then select **Developer Console**.
2. Select **Debug**, and then select **Open Execute Anonymous Window**.
3. In the Enter Apex Code window, run the sample code to create Provider Activity Measure Type records for Managed Event Participants, with an alert type of your choice. Use the following code as an example to add your configuration, but make sure you follow the JSON structure.
    
    ```json
    ProviderActivityMeasureType pamt = new ProviderActivityMeasureType(
    DeveloperName='Pamt_UtilLimits',
    MasterLabel='Pamt UtilLimits',
    Category='AccountUtilizationLimit',
    IsActive=true,
    ActivityObject='MngEventParticipant',
    Criteria='{"version":1,"contextCondition":{"conditions":[{"field":"EventMgmtPtcpTypeRoleMap.EventMgmtParticipantType.StandardType","operator":"In","value":"Attendee;Expert"}]},"utilizationTypes":{"estimated":{"conditions":[{"field":"AttendanceStatus","operator":"In","value":"SignUpComplete"}]},"committed":{"conditions":[{"field":"AttendanceStatus","operator":"In","value":"CheckInComplete"}]},"actual":{"conditions":[{"field":"AttendanceStatus","operator":"In","value":"Attended"}]}}}',
    AlertType='Warning'
    );
    
    insert pamt;
    ```
4. Click **Execute**.
5. Similarly, run the sample code to create Provider Activity Measure Type records, with criteria configuration that references the Managed Event fields, with an alert type of your choice. Make sure you add a unique developer name and master label. Use the following code as an example to add your configuration, but make sure you follow the JSON structure.
    
    ```json
    ProviderActivityMeasureType pamt = new ProviderActivityMeasureType(
    DeveloperName='Pamt_UtilLimits2',
    MasterLabel='Pamt UtilLimits2',
    Category='AccountUtilizationLimit',
    IsActive=true,
    ActivityObject='MngEventParticipant',
    Criteria='{"version":1,"contextCondition":{"conditions":[{"field":"MngEvent.Status","operator":"In","value":"Concluded"},{"field":"EventMgmtPtcpTypeRoleMap.EventMgmtParticipantType.StandardType","operator":"Equals","value":"Attendee"},{"field":"AttendanceStatus","operator":"Equals","value":"Attended"}]},"utilizationTypes":{"committed":{"conditions":[{"field":"MngEvent.Status","operator":"In","value":"Concluded"},{"field":"EventMgmtPtcpTypeRoleMap.EventMgmtParticipantType.StandardType","operator":"Equals","value":"Attendee"},{"field":"AttendanceStatus","operator":"Equals","value":"Attended"}]}}}',
    AlertType='Warning'
    );
    
    insert pamt;
    ```