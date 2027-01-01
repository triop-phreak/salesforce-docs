---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b42a53e42246ce8d12465dcd3753678e82c7328d2ee21ac63c3e122222672d59
title: Add a Field to the Patient Card Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_patient_card_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_patient_card_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac6c07497453810d6162e66cef6b6531028877a7299a338d2c283ffb9d34a3c1
description: To add a field to the Patient Card component, first create a formula field to filter which records to display, then create a Patient Card Configuration record.
products:
  - Health
release: "264"
---
# Add a Field to the Patient Card Component

To add a field to the Patient Card component, first create a formula field to filter which records to display, then create a Patient Card Configuration record.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70089e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70089e66 ">To create, change, or delete fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70089e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The delivered fields in the Patient Card component, with the exception of Campaigns, show data from the EHR Data Model. When you upgrade to the Clinical Data Model, we recommend deleting the EHR Data Model records, then creating records based on Clinical Data Model objects.

1. Create a formula field to filter which records to display. You enter the name of this field in the Override Filter Field when you create a Patient Card Configuration record.
    
    1. Create a checkbox formula field on the object you want to pull data from, for example, Health Condition.
    2. Enter a formula that returns true or false. For example, to display records from the Health Condition object where the status is Active or Relapse, enter the formula `IF( OR(( ISPICKVAL( ConditionStatus , "Active") ),( ISPICKVAL( ConditionStatus , "Relapse") )) , true, false)`.
    3. Save your work.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note See [Sample Override Filter Field Formulas for the Clinical Data Model](https://help.salesforce.com/s/articleView?id=ind.admin_patient_card_cdm_templates.htm&release=264.0.0&type=5 "Use these formulas as is, or as a starting point to create your own formulas, to filter records in the Clinical Data Model.") for formula examples.
2. Create a Patient Card Configuration record, and enter the name of your formula field in the Override Filter Field.
    1. From the App Launcher, find and select **Patient Card Configurations**.
    2. Click **New**.
    3. Enter values for each field:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d70089e178">Field Name</th>
                    <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d70089e181">Required Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e178 ">Patient Card Configuration Name</td>

                    <td data-label="Required Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e181 ">The name for this record, for example, Health Conditions. This name doesn’t appear
                      on the Patient Card.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e178 ">Object Name</td>

                    <td data-label="Required Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e181 ">The API name of the object to pull data from, for example,
                      HealthCondition.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e178 ">Field Name</td>

                    <td data-label="Required Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e181 ">
                      <p>The API name of the field on the object that has the data you want to display, for
                        example, Severity.</p>
                      <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                        <div class="slds-media slds-media_responsive">
                          <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png" alt="Note"></span></div>
                          <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Entering a lookup field generates an error. To display the value
                            of a lookup field, create a formula field that retrieves the value from the related
                            object, then enter the name of the formula field here.</div>
                        </div>
                      </div>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e178 ">Friendly Field Name</td>

                    <td data-label="Required Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e181 ">The label to display on the Patient Card, for example, Conditions.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e178 ">Sort Order</td>

                    <td data-label="Required Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e181 ">Indicates the vertical order of this field on the Patient Card. For example, if
                      you want this field to be first, enter <kbd>1</kbd>.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e178 ">Sort By</td>

                    <td data-label="Required Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e181 ">The API name of a field on the target object used to sort multiple records, for
                      example, Severity.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e178 ">Language</td>

                    <td data-label="Required Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e181 ">The locale setting for the Patient Card.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e178 ">Active</td>

                    <td data-label="Required Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e181 ">Indicates whether the Patient Card Configuration is active.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e178 ">Ascending</td>

                    <td data-label="Required Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e181 ">Indicates whether the values of this Patient Card field are sorted by ascending
                      order.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e178 ">Patient Account Lookup</td>

                    <td data-label="Required Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e181 ">The API name of the field in the object that references the patient record, for
                      example, PatientId.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e178 ">Limit</td>

                    <td data-label="Required Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e181 ">The maximum number of values displayed at a time in this field.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e178 ">Override Filter Field</td>

                    <td data-label="Required Value" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d70089e181 ">The API name of the formula field that determines which records are displayed on
                      the Patient Card. Enter the name of the field you created earlier.</td>

                  </tr>
                </tbody>
              </table>
    4. Save your work.

Considerations when adding fields:

- Consider specifying a field in Field Name that’s required in the target object. Even if a record meets the criteria to appear on the Patient Card, it doesn’t appear if the value of the field you specify for Field Name is null.
- The text you enter in Friendly Field Name isn’t available for localization using the Translation Workbench. For this text to appear in another language, clone the configuration record and enter a new Friendly Field Name value using the language that you want to display. Then set the Language field of the new record to that language. The system displays the label text that matches the user’s language setting.
- If you clone a configuration record to localize the label, modify the sort order for the new record. You can’t have two records with the same assigned sort order, so create a different version number for the new record. For instance, if the English record has 4 in the Sort Order field, then assign the Spanish version 4.1.
- When you create two Patient Card Configuration records from the same object, the fields are displayed next to each other regardless of the sort order.

#### See Also

- [Sample Formulas for Override Filter Fields for the Clinical Data Model](https://help.salesforce.com/s/articleView?id=ind.admin_patient_card_cdm_templates.htm&release=264.0.0&type=5 "Use these formulas as is, or as a starting point to create your own formulas, to filter records in the Clinical Data Model.")
- [Build a Formula Field](https://help.salesforce.com/s/articleView?id=platform.customize_formulas.htm&type=5&language=en_US)