---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea9b878d0337dfa96013c0b6c305aeebca4315668060d87244a8b02d4a355796
title: Override Optionality of Mandatory Fields Based on Hierarchy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_advanced_therapy_management_override_field_optionality.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_override_field_optionality.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94accc335580149512454e588e51f419c24a62bf4be8249beefcf96b33d0c6e4
description: Help users capture therapy data according to the requirements of the country or service territory where the therapy is performed. Display a customized list of fields and make optional fields mandatory for a combination of conditions, based on the priority number assigned to each combination.
products:
  - Life Sciences
release: "264"
---
# Override Optionality of Mandatory Fields Based on Hierarchy

Help users capture therapy data according to the requirements of the country or service territory where the therapy is performed. Display a customized list of fields and make optional fields mandatory for a combination of conditions, based on the priority number assigned to each combination.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57255e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57255e66 ">To access the Advanced Therapy Management app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57255e66 ">Health Cloud Advanced Therapy Orchestration permission set</td>

          </tr>
        </tbody>
      </table>

For example, for a therapy task called “Verify Details”, the admin must capture the Account Number field of the Account object for patients in India. The Account Number field is mandatory only in India. For the same therapy task, the Account Number field is optional for advanced therapies in Germany or the US. To comply with country-specific regulations and requirements, create an Advanced Therapy Field Optionality Override record, and assign a priority number for the combination of conditions.

Field optionality override rules use descending order of priority, that is, between priority number 10 and priority number 1, number 10 is picked first. For example, the Account object’s Account Number field is mandatory for India, when the service territory (treatment center) is Mumbai, and this combination has a priority of 10. There’s another combination of conditions where the Healthcare Provider object’s Name field is mandatory for India, while the service territory can be any state. The second combination has a priority of 1. The first field optionality record, with the priority number of 10 is considered for the override.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note You can make an optional field mandatory for a specific set of conditions, but you can’t make a mandatory field optional.

You can customize and add more conditions for the field optionality override as needed.

1. From Setup, in the Quick Find box, enter Decision Tables, and then click **Generate Decision Tables**. Click **Enable**.
2. Click the dropdown next to the Field Optionality Override decision table, and then click **Activate**.
3. From the App Launcher, find and select **Advanced Therapy Field Optionality Overrides**, and click **New Override Rule**.
    
    Optionally, click **New** to add a customized field list using a JSON string.
4. On the first window, add the conditions for an override.
    1. Select a country.
    2. Assign a priority to the combination of conditions.
    3. Select a service territory.
    4. Add a task name.
    5. Select a work procedure.
    6. Select a work type.
    7. Select a work type step.
        
        ![A new field optionality override record with a priority assigned to the combination of country, work type, work procedure, service territory, work type step, and task name.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/atm_field_optionality_screen_three.png)
    8. Click **Next**.
5. Select the object, and then select fields that you want to make mandatory.
    1. To add an object, click ![Add icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/atm_field_optipnality_icon.png).
    2. Find and select the object you want to add.
    3. Select the fields you want to display.
    4. To change a field from optional to required, click **Mandatory**.
        
        ![A new field optionality override record with the Account object's Account Number field set as mandatory.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/atm_field_optionality_screen_two.png)
    5. Click **Next**.
6. Add a display order for each of the selected fields.
7. Save your changes.