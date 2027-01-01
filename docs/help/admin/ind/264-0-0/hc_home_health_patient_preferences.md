---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb8a707110e0cb9af9463cb1b3545d46d1169e7d4329809295356e82bb02f746
title: Add Patient Preferences with Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_patient_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_patient_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61b91626547d429d1ed00a6eb7c472d7c2f05d749f1faca0bb6536b54b8c15cb
description: Home Health uses a patient’s recorded preferences when it schedules visits for them and assigns care resources to their visits. Schedulers can add these preferences to the patient from the patient’s record page in the Home Health app.
products:
  - Health
release: "264"
---
# Add Patient Preferences with Home Health

Home Health uses a patient’s recorded preferences when it schedules visits for them and assigns care resources to their visits. Schedulers can add these preferences to the patient from the patient’s record page in the Home Health app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d207753e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d207753e63 ">To add patient preferences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d207753e63 ">Manage Home Health</td>

          </tr>
        </tbody>
      </table>

The location of the user interface where you can add patient preferences depends on how your Salesforce admin configures your org. If you can’t find the user interface, ask your Salesforce admin for help.

1. In the App Launcher, find and select **Home Health**.
2. Go to the Accounts tab and open the patient’s record page.
3. Go to the Preferences tab.
4. In the Care Service Preferences section, define the patient’s preferences for the assigned care resource.
    
    - To define preferences for all visit scenarios, specify the information in the default General Preferences subsection.
    - To define preferences that are unique to specific service scenarios, add additional subsections and then specify the preference. To add additional subsections, select a service type from the **Care Service Type** field and click **Add**.
        
        The service types that you can add in the Care Service Preferences section depends on how your Salesforce admin configures service types in your org. If you need to add more types of preferences, ask you Salesforce admin for help.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note
    
    A patient's service type preferences override their general preferences. Home Health considers all the recorded preferences and assigns care resources to the patient based on their service type preferences.
5. For each preference in the Care Service Preferences section, specify the preference order between 1 and 10. A lower value indicates higher importance. If you don’t enter a value, Home Health considers a preference order of 10.
6. In the Care Resource Preferences section, add the care resources that the patient prefers, requires, and wants to avoid.
7. In the Timing Preferences section, select an Operating Hours record that specifies the time slots that the patient is open to scheduling visits for.
8. Save your changes.

#### See Also

- [_Salesforce Help_: Define Skills, Preferences, Objectives, and Work Types for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_define_skills_and_work_types.htm&type=5&language=en_US)