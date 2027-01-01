---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 710b3f384fb19ca0501141fc3565da2d156d1fbd176bfcf2015da5143303167f
title: Team Enablement Programs Tab Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_team_enablement_programs_tab_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_team_enablement_programs_tab_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22e803b409fda01d7a41b1bbba70034924bb776bb05258b6245a8fefe2317360
description: Managers track their direct reports' progress in employee enablement programs. For this they need access to the Team Enablement Programs tab of Employee Portal. To make this tab visible to the managers, use a sharing set to grant managers access to their direct reports' account and user records.
products:
  - Service Cloud
release: "264"
---
# Team Enablement Programs Tab Setup

Managers track their direct reports' progress in employee enablement programs. For this they need access to the Team Enablement Programs tab of Employee Portal. To make this tab visible to the managers, use a sharing set to grant managers access to their direct reports' account and user records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Make sure the sharing set includes the Customer Community Plus User profile or its clone, along with these access mappings to the direct reports' account and user records.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d134823e50">Object</th>
        <th class="slds-cell-wrap" scope="col" id="d134823e53">Mappings</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Object" headers="d134823e50">Account</td>
        <td class="slds-cell-wrap" data-label="Mappings" headers="d134823e53">
          <ul>
            <li>User: Account.PersonContact</li>

            <li>Target account: PersonContact.ReportsTo</li>

            <li>Access level: Read Only</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Object" headers="d134823e50">User</td>
        <td class="slds-cell-wrap" data-label="Mappings" headers="d134823e53">
          <ul>
            <li>User: Account.PersonContact</li>

            <li>Target user: Contact.ReportsTo</li>

            <li>Access level: Read Only</li>

          </ul>

        </td>
      </tr>
    </tbody></table>

See [Create a Sharing Set for Experience Cloud Site Users](https://help.salesforce.com/s/articleView?id=platform.networks_setting_light_users.htm&language=en_US).