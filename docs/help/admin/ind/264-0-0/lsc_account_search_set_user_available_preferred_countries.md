---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b53ea7cdef5e50e041c71b94e19293b3c0e0e8e10c905f7bdd57d52e6ccdfa66
title: Configure User-Specific Country Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_search_set_user_available_preferred_countries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_set_user_available_preferred_countries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85456ff3ac3c3901b49ff3b51c6f5b5942e46d2e3f192670485aadb6fc8bd5e4
description: Narrow the account search scope by configuring the user-specific country settings. Define countries accessible by a user, and designate a country preferred by the user for specific interactions.
products:
  - Life Sciences
release: "264"
---
# Configure User-Specific Country Settings

Narrow the account search scope by configuring the user-specific country settings. Define countries accessible by a user, and designate a country preferred by the user for specific interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66973e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66973e68 ">To configure user-specific country settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66973e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Add valid ISO country codes to the Available Countries and Preferred Country picklists. The values must match the countries that are active and visible in the State and Country/Territory Picklists.

The user-specific country settings determine which countries the account search runs against, not which billing or shipping country the results are filtered by. When a user performs an external search, the country is selected in this order:

- The country that the user selects in the Contact Point Address section of the search page.
- If the user doesn’t select a country, the Preferred Country configured on the user’s User Additional Info (UAI) record.
- If no preferred country is configured, the first country in the user’s Available Countries.

The account billing country, shipping country, and the country on the user record aren’t used to scope the search.

1. From the App Launcher, find and select **User Additional Info**.
2. Open the relevant user additional info (UAI) record.
3. In the Information section, click ![edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/hc_edit.png) next to any of the fields.
    1. For Available Countries, select a country from Available and move it to Chosen.
    2. For Preferred Country, select a country from the dropdown.
4. Save your changes.
    
    If you don’t find a record for a user, you can create a User Additional Info record. You can also upload these records in bulk by using [data loader](https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/data_loader_intro.htm).

For the country dropdown to appear in the search screen, the CountryCode field must also be present in the Contact Point Address field set, and the DbSchema\_UserAdditionalInfo metadata cache must be generated and assigned to the user.