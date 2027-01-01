---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c530fef517be5b4c1dd1dcb5377baaad5f326d376adb088750c63f686f85222
title: Use Flow Builder to Convert Leads to Patients
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_process_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_process_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 953d85f0821b6bdbdf5930305f7e3ff78e4ac02b2e888ed0724ac5245ae7126c
description: Enable care coordinators to convert leads to patient records within Health Cloud by setting up a simple conversion process in Flow Builder.
products:
  - Health
release: "264"
---
# Use Flow Builder to Convert Leads to Patients

Enable care coordinators to convert leads to patient records within Health Cloud by setting up a simple conversion process in Flow Builder.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d133303e66">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e66 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note This flow isn't compatible with custom fields on the Account object that are marked as required. Before activating this flow, review the custom fields on the Account object. Instead of marking these fields required, use a custom validation rule to check for a value in these fields when an account is saved.

To use this flow in a Health Cloud org with person accounts enabled, you must configure a default mapping record to create patients or members. See [Map Person Accounts in Health Cloud](https://help.salesforce.com/s/articleView?id=ind.admin_map_person_accounts.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**
2. Click **New Flow**.
3. Click **Record-Triggered Flow**.
4. Configure the Start element.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:17.006802721088434%">
              <col style="width:82.99319727891157%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d133303e146">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d133303e149">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e146 ">Select Object</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e149 ">
                  <kbd>Lead</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e146 ">Configure Trigger</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e149 ">Trigger the flow when <strong class="uicontrol">A record is created or
                    updated</strong></td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e146 ">Set Entry Conditions</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e149 ">
                  <p>Condition Requirements: <strong class="uicontrol">All Conditions are Met
                      (AND)</strong></p>
                  <ul>
                    <li><kbd>IsConverted Equals False</kbd></li>
                    <li><kbd>HC4a__IsMarkedForPatientConversion__c
                        Equals True</kbd></li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e146 ">When to Run the Flow for Updated Records</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e149 ">
                  <strong class="uicontrol">Every time a record is updated and meets the
                    condition requirements</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e146 ">Optimize the Flow for</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e149 ">
                  <strong class="uicontrol">Actions and Related
                    Records</strong>
                </td>

              </tr>
            </tbody>
          </table>
5. Add an Apex action that converts leads to patients.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:17.006802721088434%">
              <col style="width:82.99319727891157%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d133303e245">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d133303e248">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e245 ">Action</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e248 ">
                  <kbd>Lead to Individual
                    Conversion</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e245 ">Label</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e248 "><kbd>Lead to Individual Conversion</kbd> or
                  another descriptive label</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e245 ">API Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e248 ">Accept the default value.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e245 ">Set Input Values for the Selected Action</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e248 ">
                  <p>Include <strong class="uicontrol">leadIds</strong>.</p>
                  <p style="margin-bottom:0;">For the
                    <strong class="uicontrol">leadIds</strong> input, enter
                    <kbd>{!Record.Id}</kbd>.
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
6. Add an Apex action that creates care plans.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:17.006802721088434%">
              <col style="width:82.99319727891157%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d133303e332">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d133303e335">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e332 ">Action</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e335 ">
                  <kbd>Create CarePlan and Care
                    Team</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e332 ">Label</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e335 "><kbd>Create Care Plan</kbd> or another
                  descriptive label</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e332 ">API Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e335 ">Accept the default value.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e332 ">Set Input Values for the Selected Action</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d133303e335 ">
                  <p>Include <strong class="uicontrol">leadIds</strong>.</p>
                  <p style="margin-bottom:0;">For the
                    <strong class="uicontrol">leadIds</strong> input, enter
                    <kbd>{!Record.Id}</kbd>.
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
7. Activate the flow.