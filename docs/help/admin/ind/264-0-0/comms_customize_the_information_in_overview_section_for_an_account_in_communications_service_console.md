---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81ae6fc73d4490d3c124a3ba42c6c2c0a7e4a72cb100db6dd1b1cb0d4cff524d
title: Customize the Account Overview Section in Communications Service Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_customize_the_information_in_overview_section_for_an_account_in_communications_service_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_customize_the_information_in_overview_section_for_an_account_in_communications_service_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e36484da5a4544c41480a2ba82917b11231f973765a99785c5df19f3bb67ed2
description: The Overview section provides an overview of the services associated with an account. By default, this section shows four services. It shows services that were modified most recently. Each service is shown on a separate card.
products:
  - Communications
release: "264"
---
# Customize the Account Overview Section in Communications Service Console

The Overview section provides an overview of the services associated with an account. By default, this section shows four services. It shows services that were modified most recently. Each service is shown on a separate card.

The default configuration of the Overview section shows these details:

- The service name
- The service description
- The unique identifier—for services where this attribute isn't applicable, nothing is shown.
- The date of purchase
- The status information—for example, ‘Purchased’
- A Manage menu for editing service details

To view and modify OmniStudio content from designers, including FlexCards and their data sources, you must install Salesforce Industries Communications, Media, and Energy (CME).

To customize the Overview section, customize these FlexCards and their data sources:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:12.5%">
            <col style="width:12.5%">
            <col style="width:12.5%">
            <col style="width:12.5%">
            <col style="width:12.5%">
            <col style="width:12.5%">
            <col style="width:12.5%">
            <col style="width:12.5%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23078e107">Flexcard</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23078e110">Data Source</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23078e113">Sample Input</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23078e116">Required Input</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23078e119">Sample Output</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23078e123">Data Source Output Field Name</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23078e126">Salesforce Field Name</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23078e129">Used In</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d23078e107 ">SFIServicesWrapper</td>

              <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d23078e110 ">sfi_GetServicesByAccountId (Integration Procedure)</td>

              <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23078e113 ">
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="comms_customize_the_information_in_overview_section_for_an_account_in_communications_service_console__codeblock_gwh_mtb_wbc"><a name="comms_customize_the_information_in_overview_section_for_an_account_in_communications_service_console__codeblock_gwh_mtb_wbc"><!-- --></a><code class="language-json">{
"AccountId" : "001B000001RUBsBIAX",
"Status" : "Obsolete"
}</code></pre>
              </td>

              <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23078e116 "><a name="comms_customize_the_information_in_overview_section_for_an_account_in_communications_service_console__ul_hwh_mtb_wbc"><!-- --></a>
                <ul id="comms_customize_the_information_in_overview_section_for_an_account_in_communications_service_console__ul_hwh_mtb_wbc">
                  <li>
                    <p>Account ID</p>
                  </li>

                  <li>
                    <p>Asset Status</p>
                  </li>

                </ul>
              </td>

              <td data-label="Sample Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d23078e119 ">
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="comms_customize_the_information_in_overview_section_for_an_account_in_communications_service_console__codeblock_iwh_mtb_wbc"><a name="comms_customize_the_information_in_overview_section_for_an_account_in_communications_service_console__codeblock_iwh_mtb_wbc"><!-- --></a><code class="language-json">{
  "Service": [
    {
      "AssetName": "100GB Offer",
      "id": "02iB00000008jZ6IAI",
      "AccountId": "001B000001RUBsBIAX",
      "Status": "Purchased",
     "Description" : "100GB Offer with Free SIM",
    "ProductFamily" : "Mobile",
   "PurchaseDate" : "2022-11-01T12:54:45.000Z",
  "Status": "Purchased",
 "ServiceIdentifier" : "5678903445"
    }
  ],
  "ServiceListSize": 1
}</code></pre>
              </td>

              <td data-label="Data Source Output Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23078e123 "><a name="comms_customize_the_information_in_overview_section_for_an_account_in_communications_service_console__ol_jwh_mtb_wbc"><!-- --></a>
                <ul id="comms_customize_the_information_in_overview_section_for_an_account_in_communications_service_console__ol_jwh_mtb_wbc">
                  <li>
                    <p>AssetName</p>
                  </li>

                  <li>
                    <p>AccountId</p>
                  </li>

                  <li>
                    <p>Description</p>
                  </li>

                  <li>
                    <p>id</p>
                  </li>

                  <li>
                    <p>ProductFamily</p>
                  </li>

                  <li>
                    <p>PurchaseDate</p>
                  </li>

                  <li>
                    <p>Status</p>
                  </li>

                  <li>
                    <p>ServiceIdentifier</p>
                  </li>

                  <li>
                    <p>ServiceListSize</p>
                  </li>

                </ul>
              </td>

              <td data-label="Salesforce Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23078e126 "><a name="comms_customize_the_information_in_overview_section_for_an_account_in_communications_service_console__ol_kwh_mtb_wbc"><!-- --></a>
                <ul id="comms_customize_the_information_in_overview_section_for_an_account_in_communications_service_console__ol_kwh_mtb_wbc">
                  <li>
                    <p>Asset Name</p>
                  </li>

                  <li>
                    <p>Asset Acount Id</p>
                  </li>

                  <li>
                    <p>Asset Description</p>
                  </li>

                  <li>
                    <p>Asset Id</p>
                  </li>

                  <li>
                    <p>Asset ProductFamily</p>
                  </li>

                  <li>
                    <p>Asset PurchaseDate</p>
                  </li>

                  <li>
                    <p>Asset Status</p>
                  </li>

                  <li>
                    <p>Asset Uuid</p>
                  </li>

                  <li>
                    <p>Number of assets</p>
                  </li>

                </ul>
              </td>

              <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d23078e129 ">Middle column of the Account 360 page</td>

            </tr>
            <tr class="">
              <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d23078e107 ">SFIServiceCard</td>

              <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d23078e110 ">NA</td>

              <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23078e113 ">NA</td>

              <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23078e116 ">NA</td>

              <td data-label="Sample Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d23078e119 ">NA</td>

              <td data-label="Data Source Output Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23078e123 ">NA</td>

              <td data-label="Salesforce Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23078e126 ">NA</td>

              <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d23078e129 ">Middle column of the Account 360 page</td>

            </tr>
          </tbody>
        </table>