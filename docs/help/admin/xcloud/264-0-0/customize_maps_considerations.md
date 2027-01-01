---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bbd9b981e2a87c802617992a4b984e710db23cb2722086e05e84ea3b0a2aed7
title: Considerations for Autocompleting Addresses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/customize_maps_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.customize_maps_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08bdfb49e0588112c7d27ba20761140901f6820c79037af2d78bdea0d4abcb31
description: Get familiar with these considerations before you enable the autocomplete address fields feature.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Considerations for Autocompleting Addresses

Get familiar with these considerations before you enable the autocomplete address fields feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62524e70">User
            Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62524e70 ">To modify maps and location settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62524e70 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

- The autocomplete address fields feature is available for all versions of the Salesforce mobile app, Lightning Experience, Experience Cloud Aura, and Experience Cloud LWR sites.
- To populate address details, Maps and Location Services uses the [Google Maps Geocoding API](https://developers.google.com/maps/documentation/geocoding/overview).
    - To use this API, add \*.forceusercontent.com to any existing allowlists for your network, firewalls, and proxies.
    - If the Geocoding API can’t map or parse an address component, then Maps and Location Services can’t autocomplete the address field.
- Autocomplete address picklist results are optimized for these countries:
    - Australia
    - Brazil
    - Canada
    - France
    - Germany
    - Japan
    - Netherlands
    - Russia
    - Spain
    - Sweden
    - United Kingdom
    - USA
- It’s possible for Autocomplete to work with additional countries, including new states added to State and Country Picklists, if they match Google Maps provided values. These aren’t optimized by Salesforce and must be reviewed and maintained by you.