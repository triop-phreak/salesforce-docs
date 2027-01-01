---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b43fdf90aa39fdecab326f1b2109dd1a57c0e63947b4c8e55a99184d418c171
title: Manage Advertiser and Agency Information for WideOrbit WO Traffic Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_wide_orbit_integration_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_wide_orbit_integration_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f55edd547bdfbab4919dcae456ea5a2576ead7ddefa06d0fc5ce36059a5873d
description: Before sales reps use the WideOrbit WO Traffic integration to send account information to WO Traffic, make sure the records related to advertisers and agencies are available in Salesforce.
products:
  - Media
release: "264"
---
# Manage Advertiser and Agency Information for WideOrbit WO Traffic Integration

Before sales reps use the WideOrbit WO Traffic integration to send account information to WO Traffic, make sure the records related to advertisers and agencies are available in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud</td></tr></tbody></table>

## Ad Server

The Ad Server object stores information about the external ad servers and order management systems (OMS) that your company integrates Salesforce with. For the integration with WO Traffic, create an ad server with these key details.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46858e66">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46858e69">Values</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d46858e66 ">Ad Server Name</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d46858e69 ">Enter a name that identifies the external ad server.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d46858e66 ">Named Credential Reference</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d46858e69 ">
              <p>Enter the name of the named credential that's created when the Media External Account
                WideOrder Integrations API MuleSoft app is enabled.</p>
              <p style="margin-bottom:0;">The named credential is required only
                if you want to send account information to WO Traffic by using Mulesoft.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d46858e66 ">Ad Server Network Id</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d46858e69 ">Enter the network ID of your company's WO Traffic instance.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d46858e66 ">Ad Server Company</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d46858e69 ">Enter the name of the business unit that manages the ad server.</td>

          </tr>
        </tbody>
      </table>

## Ad Server Account

The Ad Server Account object stores information that connects an advertiser or an agency with the ad server where they want to sync their information. For the integration with WO Traffic, create unique ad server accounts for each advertiser or agency whose information you want to send and receive from WO Traffic with these details.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46858e138">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46858e141">Values</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d46858e138 ">Ad Server Account Name</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d46858e141 ">Enter a name that identifies the external ad server and the advertiser or
              agency.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d46858e138 ">Advertiser</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d46858e141 ">Select the account of the advertiser or the agency that the associated ad server is
              for.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d46858e138 ">Ad Server</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d46858e141 ">Select the ad server that represents your company's WO Traffic instance.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d46858e138 ">Account Type</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d46858e141 ">
              <p>Select whether the ad server account is for an advertiser or an agency.</p>
              <p style="margin-bottom:0;">The field
                support only Advertiser and Agency values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d46858e138 ">Properties</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d46858e141 ">
              <p>Enter the required information for WO Traffic but isn't stored in a standard object or
                field in Salesforce.</p>
              <p>For example, add the required information about external properties
                in a JSON format.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"propertyDefaults": [
        {
            "propertyId": "e9255c2e-ba86-40bc-95ed-6529b0153602",
            "advertiserSeparation": 0,
            "orderSeparation": 900,
            "co-opStatus": "None",
            "unitCodeId": "dded6df9-48e1-477e-8191-0084abfab052",
            "demographicId": "52c11c5a-3203-40a5-b6ef-06bb023cc899",
            "newBusinessEnd": null,
            "specialHandling": "",
            "suppressCredits": false,
            "suppressMakegoodInfo": false,
            "suppressRatingsImps": false,
            "suppressRates": false
        }
    ]
}</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## Ad Server User

The Ad Server User object stores information about the employees of your company who use external ad servers to mange their everyday tasks such as managing ad inventory or working with sales deals. For the integration with WO Traffic, create unique ad server users for each employee who works on your company's instance of WO Traffic with these details.

 
| Field | Values |
| --- | --- |
| Ad Server User Name | Enter a name that identifies the username of the employee who works in the external ad server. |
| Ad Server | Select the ad server that represents your company's WO Traffic instance. |
| User | Select the user of the employee who works in the external ad server. |
| Ad Server User Properties | Enter additional information that you want to sync in WO Traffic for the ad server user in a JSON format. |