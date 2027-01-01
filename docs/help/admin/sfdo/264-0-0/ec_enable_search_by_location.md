---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b53d20ffe5b1375598734bc7e3972858610d38fc7c6aea1f13c408ec307499cc
title: Enable Search By Location
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_enable_search_by_location.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_enable_search_by_location.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7a554da48bee20ef41ad2abf9b4830fa08ebbba8019864617ae67a21965ab2f
description: To allow users to search for addresses in a specific geographical range, optionally, turn on geocoding rules and update data manager longitude and latitude fields in Data Processing Engine.
products:
  - Education
release: "264"
---
# Enable Search By Location

To allow users to search for addresses in a specific geographical range, optionally, turn on geocoding rules and update data manager longitude and latitude fields in Data Processing Engine.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Unlimited</strong>, <strong class="uicontrol">Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d157570e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d157570e71 ">To configure data integration rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d157570e71 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

1. Configure Geocodes for Account Billing Address rule.
    1. From Setup, in the Quick Find box, enter Data Integration Rules and then select **Geocodes for Account Billing Address**.
    2. Activate the rule using the default settings.
2. Update the account billing longitude and latitude fields in Data Manager after you deploy the Maintain Searchable Campus Data Data Processing Engine job.
    1. From Setup, in the Quick Find box, enter Data Pipeline and then select **Getting Started**.
    2. Click **Launch Data Manager** and then click **Connections**.
    3. In SFDC\_LOCAL, select **Account**.
    4. For the Billing Latitude and Billing Longitude columns, set Precision to 13 and Scale to 10.
    5. Repeat to set the same Latitude and Longitude values for EduInstSearchableProfile.

SEE ALSO:

- [Activate the Data Integration Rule for a Data Service](https://help.salesforce.com/s/articleView?id=sales.ddc_data_integration_rule_activating.htm&type=5&language=en_US)