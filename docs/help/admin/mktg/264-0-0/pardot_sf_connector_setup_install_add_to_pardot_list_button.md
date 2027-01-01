---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0833b15b69cdc49da905e1d4969d619e29cc294e5c48d50541571cb29fccf391
title: Adding Account Engagement Standard Actions to Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_install_add_to_pardot_list_button.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_install_add_to_pardot_list_button.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9932798171c2ddcdb957c0d323d7c4bb1fd58eb7d9fa82b02bac843b12e3cf0f
description: Add Account Engagement buttons and actions to Salesforce as standard actions in list views and on certain record pages. Quick action record buttons are only supported in production orgs, not in Salesforce sandboxes.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Adding Account Engagement Standard Actions to Salesforce

Add Account Engagement buttons and actions to Salesforce as standard actions in list views and on certain record pages. Quick action record buttons are only supported in production orgs, not in Salesforce sandboxes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80495e48">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80495e48 ">To create custom buttons:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80495e48 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

Add actions to record pages in Salesforce in the Page Layout of the standard object such as the Lead or Contact object. To add actions to list views, customize a page layout from the management settings for the appropriate object.

To use these buttons, users must be assigned a Sales Cloud, Service Cloud, or CRM User permission set. These buttons don’t create prospects unless you enable the Automatically create prospects in Account Engagement if they’re created in Salesforce setting for the Salesforce connector.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:19.333333333333332%">
          <col style="width:40.666666666666664%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80495e105">Action</th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d80495e108">Availability in Salesforce</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d80495e105 ">Add to
              Prospect
              List</td>

            <td data-label="Availability in Salesforce" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d80495e108 ">
              <p>Object Page Layouts</p>
              <ul>
                <li>Lead</li>
                <li>Contact</li>
              </ul>
              <div>
                <p>List View Objects</p>
                <ul>
                  <li>Lead</li>
                  <li>Contact</li>
                </ul>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d80495e105 ">Add to Engagement Studio List</td>

            <td data-label="Availability in Salesforce" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d80495e108 ">
              <p>Object Page Layouts</p>
              <ul>
                <li>Lead</li>
                <li>Contact</li>
              </ul>
              <div>
                <p>List View Objects</p>
                <ul>
                  <li>Lead</li>
                  <li>Contact</li>
                </ul>
              </div>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Actions in Lightning Experience](https://help.salesforce.com/s/articleView?id=platform.actions_in_lex.htm&language=en_US)
- [Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&language=en_US)
- [Customize Search Layouts](https://help.salesforce.com/s/articleView?id=ai.customizing_search_layouts.htm&language=en_US)