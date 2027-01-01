---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d52077eedf81656da00013683cdd270d2309d8403c1f998ca135b1743df5d8d
title: Edit State, Country, and Territory Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_state_country_picklists_edit_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_edit_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb19ebd5f0bd5d01da292f312a9bee5b516ff2a9aa504a3f3ab78fc8970b8494
description: To customize the states, countries, and territories in your picklists, edit their details.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Edit State, Country, and Territory Details

To customize the states, countries, and territories in your picklists, edit their details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except Database.com</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49862e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49862e64 ">To add or edit state, country, or territory details:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49862e64 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

To add or edit a state or province, navigate to its detail page through the detail page of its associated country.

In the case that the name of a country changes, that change is only automatically applied to new organizations. If you have an existing organization, you must manually update the country name.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note When there is a state or country translation for the target language configured in Translation Workbench, the translation value will be displayed in the picklist.

1. From Setup, in the Quick Find box, enter State, and then select **State and Country/Territory Picklists**.
2. Click **Configure States, Countries, and Territories** and choose your action.
    - To add a country, click **New Country/Territory**.
    - To edit a country, click **Edit** and select the country.
    - To add a state or province to a country, click **Edit**, select the country, and click **New State**.
    - To edit a state or province, click **Edit**, then select the country and state, and click **Edit**.
3. Configure the State, Country, and Territory picklist fields.
4. Specify whether the state, country, or territory is **Active** and available in the Metadata API and can be imported.
5. For an active state, country, or territory, specify whether it’s also **Visible** and available to users.
6. Save your changes.

#### See Also

- [Let Users Select States, Countries, and Territories from Picklists](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_overview.htm&release=264.0.0&type=5 "State and country/territory picklists let users select states, countries and territories from predefined, standardized lists, instead of entering state and country/territory data into text fields. State and country/territory picklists offer faster and easier data entry. They help to ensure cleaner data that can be harnessed for other uses—in reports and dashboards, for example. They protect data integrity by preventing typos, alternate spellings, and junk data—even in records updated through the API.")
- [Configure State and Country/Territory Picklists](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_configure.htm&release=264.0.0&type=5 "Configuring state and country/territory picklists means choosing which states and countries you want to be available in your Salesforce org. It lets you make state and country/territory picklists available for purposes like importing data, working with external systems, and accessing picklist data from the Metadata API.")
- [Integration Values for State and Country/Territory Picklists](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_integ_values.htm&release=264.0.0&type=5 "An integration value is a customizable text value that’s linked to a state or country/territory code. Integration values for states, countries, and territories default to the full ISO-standard state, country, and territory names. The way integration values function is similar to the way API names of custom fields and objects function. Configure integration values so integrations that you set up before enabling state and country/territory picklists continue to work.")
- [State and Country/Territory Picklists and Metadata API](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_api.htm&release=264.0.0&type=5 "If you’re editing many state and country/territory picklist integration values, using Metadata API is more efficient than editing values in Setup. You can also use Metadata API to create new states, countries, and territories.")
- [State, Country, and Territory Picklist Fields](https://help.salesforce.com/s/articleView?id=xcloud.state_country_and_territory_picklist_fields.htm&release=264.0.0&type=5 "Understand the state, country, and territory picklist fields.")