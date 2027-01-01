---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd31181b51ea05c9e8bee5786082f057b3da4b44a96a175c70382c024a67325d
title: Set Up Briefcase Records for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_setup_briefcase.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_setup_briefcase.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c1f7c331f71b29c71af0d5dfd501139d39c693c7e4f4c69e3d36c75a460fa66
description: Enable your clinicians in the field to access information seamlessly when their mobile app is offline. Use Briefcase Builder to create a Briefcase, which is a set of rules and filters that select records for offline use. Connect the Field Service mobile app with the Briefcase to give your clinicians access to the most relevant records, even when there’s a network outage or spotty internet coverage.
products:
  - Health
release: "264"
---
# Set Up Briefcase Records for Home Health

Enable your clinicians in the field to access information seamlessly when their mobile app is offline. Use Briefcase Builder to create a Briefcase, which is a set of rules and filters that select records for offline use. Connect the Field Service mobile app with the Briefcase to give your clinicians access to the most relevant records, even when there’s a network outage or spotty internet coverage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d229521e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d229521e60 ">To create a Briefcase:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d229521e60 ">
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Add the relevant objects and related objects to the Briefcase that you want to make available offline. You can also select a subset of relevant record data for your mobile workers by selecting Related Lists or Lookup Fields that relate to an object. You can further refine the data by applying filters and logic conditions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note We recommend that you create two Briefcase records, one for patient clinical details and another for patient assessment details.

Prerequisite: [Download the Field Service Connected App](https://help.salesforce.com/s/articleView?id=service.mfs_prepare.htm&type=5&language=en_US)

1. [Create a briefcase](https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_add_new_briefcase.htm&type=5&language=en_US) for patient clinical details and configure these properties.
    1. Next to Object Rules, click the plus sign (+), and select **Service Appointment**.
    2. For Service Appointment, set the first filter as **Scheduled Start Less Than or Equal This Day**, second filter as **Scheduled End Greater Than or Equal This Day**, and filter logic as **(1 AND 2)**.
    3. Click **Add Related Object** and add Account as a related object by selecting the Account ID Lookup field. Account ID is a field on the Service Appointment object.
        
        In the Account properties, delete the filter.
    4. Add more related objects for Account as shown in the table. You can also add related objects for the Allergy Intolerance and Medication Statement objects. The table shows which related list or lookup field to select to relate the objects.
        
        | Related Object | Related List and Lookup Field |
        | --- | --- |
        | Service Appointment > Account > Allergy Intolerance | Allergy\_Intolerance\_Patients, Related List on Account |
        | Service Appointment > Account > Allergy Intolerance > Patient Health Reaction | PatientHealthReactionParents, Related List on Allergy Intolerance |
        | Service Appointment > Account > Care Request | MemberCareRequests, Related List on Account |
        | Service Appointment > Account > Clinical Encounter | Account ID, Related List on Account |
        | Service Appointment > Account > Health Condition | Health\_Condition\_Patients, Related List on Account |
        | Service Appointment > Account > Patient Immunization | Account ID, Related List on Account |
        | Service Appointment > Account > Patient Medical Procedure | Patient\_Medical\_Procedures1, Related List on Account |
        | Service Appointment > Account > Medication Request | Medication\_Request\_Patients, Related List on Account |
        | Service Appointment > Account > Account Service Preference | AccountServicePreferenceAccounts, Related List on Account |
        | Service Appointment > Account > Resource Preference | ResourcePreferences, Related List on Account |
        | Service Appointment > Account > Service Resource | ServiceResources, Related List on Account |
        | Service Appointment > Account > Operating Hours | Operating Hour ID, Field on Account |
        | Service Appointment > Account > Medication Statement | Medication\_Statement\_Patient, Related List on Account |
        | Service Appointment > Account > Medication Statement > Medication | Medication ID, Field on Medication Statement |
        | Service Appointment > Account > Medication Statement > Patient Medication Dosage | PMDParents, Related List on Medication Statement |
2. Click **Next**, and assign the Briefcase to clinicians.
    1. Select the plus sign (+) next to each user or group that you want to assign the Briefcase.
    2. Click **Next**.
3. Select and associate the Field Service mobile app with your Briefcase.
    1. In the Connected Apps field, search for and select **Salesforce Field Service for iOS** and **Salesforce Field Service for Android**.
    2. Click **Activate**.
4. Similarly, [create another briefcase](https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_add_new_briefcase.htm&type=5&language=en_US) for patient assessment details and configure these properties.
    1. Next to Object Rules, click the plus sign (+) and select **Assessment Staged Data**.
    2. Set Maximum Records Returned as 1.
        
        Don't set any filters for the Assessment Staged Data object.
    3. Click the plus sign (+) and select **Omni Process**.
    4. Set the filter as **Active Equals True**.
    5. Add related objects for Omni Process as shown in the table.
        
        | Related Object | Related List and Lookup Field |
        | --- | --- |
        | Omni Process > Omni Process Element | OmniProcessElements, Related List on Omni Process |
        | Omni Process > Omni Process Element > Omni Process Assessment Question Version | OmniProcessAQVersions, Related List on Omni Process Element |
        | Omni Process > Omni Process Element > Omni Process Assessment Question Version > Assessment Question Version | Assessment Question Version ID, Field on Omni Process Assessment Question Version |
    6. Click the plus sign (+) and select **Assessment**.
        
        Don't set any filters for the Assessment object.
    7. Click the plus sign (+) and select **Omniscript Saved Session**.
        
        Don't set any filters for the Omniscript Saved Session object.
    8. Add **Attachment** as the related objects for Omniscript Saved Session.
    9. Click the plus sign (+) and select **Assessment Question Response**.
    10. Set Maximum Records Returned as 1.
        
        Don't set any filters for the Assessment Staged Data object.
    11. Click the plus sign (+) and select **Content Document.**
        
        Don't set any filters for the Content Document object.
    12. Add related objects for Content Document as shown in the table.
        
        | Related Object | Related List and Lookup Field |
        | --- | --- |
        | Content Document> Content Version | ContentVersion, Related List on Content Document |
        | Content Document> Content Link | ContentLink, Related List on Content Document |
        |   |   |
    13. Save your changes.
    14. Assign the Briefcase to clinicians and associate the Field Service mobile app with your Briefcase.

The Briefcases are connected with the Field Service mobile app and activated for the assigned users and groups.

#### See Also

- [_Salesforce Help_: Configure a Briefcase](https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_create.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up Assessments for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_setup_assessments.htm&type=5&language=en_US)
- [_Salesforce Help_: Complete Assessments for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_complete_assessments.htm&type=5&language=en_US)