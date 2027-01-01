---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70d165548c3399e934302412537948b361ef9e8cac4f03a589655f50ece46942
title: Set Up Geo Countries for Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_geocountry.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_geocountry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49181bde54208dbdc43904e5855ce46752f052b6feb91cabd82a8a2f430f6d78
description: Create Geo Country and Geo State records to model the countries and states where vehicles are registered or sold. Vehicle definitions are associated with geocountries because the make and model specifications can vary by country. Asset titles are associated to geo states because a vehicle is officially registered in a state.
products:
  - Automotive
release: "264"
---
# Set Up Geo Countries for Automotive Cloud

Create Geo Country and Geo State records to model the countries and states where vehicles are registered or sold. Vehicle definitions are associated with geocountries because the make and model specifications can vary by country. Asset titles are associated to geo states because a vehicle is officially registered in a state.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63148e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63148e66 ">To create geocountries and geostates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63148e66 ">Create access on GeoCountry and GeoState</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Geo Countries**.
2. Click **New**.
3. Enter the two-character alphabetic ISO code for the country.
    
    For a list of supported ISO codes, see [Standard Countries and Territories for Address Picklists](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_standard_countries.htm&type=5&language=en_US).
4. Save your changes.
    
    The record is automatically created and based on the ISO code, the Name field is populated by the country name. For example, if you enter AU as the ISO code, a record with name Australia is created.
5. From the App Launcher, find and select **Geo States**.
6. Click **New**.
7. Enter the name of the state or province.
8. Enter the two-character alphabetic ISO code for the state or province.
9. Select the geo country that the state or province is in.
10. Save your changes.

![A geocountry record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_setup_geocountry.png)