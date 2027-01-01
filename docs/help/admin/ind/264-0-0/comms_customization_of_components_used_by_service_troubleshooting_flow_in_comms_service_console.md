---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd36f2790be233dae81e113ade7abb8ee44bfd82c290ebcb4e159d449de3b3c6
title: Customize the Service Troubleshooting Flow Components in Communications Service Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_customization_of_components_used_by_service_troubleshooting_flow_in_comms_service_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_customization_of_components_used_by_service_troubleshooting_flow_in_comms_service_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92751ccfbaa5f26d8975921e6f51ae8e3ca59e4d9efb4371284b3621acc2a4e1
description: The Service Troubleshooting feature is built using OmniStudio components. The main Service Troubleshooting OmniScript (sfi/Troubleshooting) uses OmniScript, FlexCards, Integration Procedures, and Data Mappers throughout the troubleshooting flow. You can customize the Service Troubleshooting flow by adding or removing steps in the OmniScript or by modifying the FlexCards and Integration Procedures used as data sources. Consult the following table for detailed information on each OmniScript component used in the Service Troubleshooting flow.
products:
  - Communications
release: "264"
---
# Customize the Service Troubleshooting Flow Components in Communications Service Console

The Service Troubleshooting feature is built using OmniStudio components. The main Service Troubleshooting OmniScript (sfi/Troubleshooting) uses OmniScript, FlexCards, Integration Procedures, and Data Mappers throughout the troubleshooting flow. You can customize the Service Troubleshooting flow by adding or removing steps in the OmniScript or by modifying the FlexCards and Integration Procedures used as data sources. Consult the following table for detailed information on each OmniScript component used in the Service Troubleshooting flow.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32138e49">OmniScript Step</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32138e52">Flexcard</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32138e55">Data Source</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32138e58">Required Input</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32138e61">Sample Input</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32138e65">Tab/Page</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32138e68">Customization</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32138e71">Details</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="OmniScript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e49 ">IPToFetchCustomerDetails</td>

          <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e52 ">NA</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e55 ">sfi_GetCustomerDetails (IP)</td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e58 ">ContextId</td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e61 ">
            <code>{"ContextId": "001B000001RTui1IAD"}</code>
          </td>

          <td data-label="Tab/Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e65 ">NA</td>

          <td data-label="Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e68 ">NA</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e71 ">IP is used to fetch current account details</td>

        </tr>
        <tr class="">
          <td data-label="OmniScript Step" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d32138e49 ">SelectAsset</td>

          <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e52 ">SFIDisputeManagmentCustomerDetailsCard</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e55 ">NA</td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e58 ">NA</td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e61 ">NA</td>

          <td data-label="Tab/Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e65 ">Select Asset</td>

          <td data-label="Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e68 ">NA</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e71 ">Flexcard to display customer details.</td>

        </tr>
        <tr class="">
          <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e52 ">SFITroubleShootingAssets</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e55 ">NA</td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e58 ">NA</td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e61 ">NA</td>

          <td data-label="Tab/Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e65 ">NA</td>

          <td data-label="Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e68 ">NA</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e71 ">Flexcard to display Assets</td>

        </tr>
        <tr class="">
          <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e52 ">SFITroubleShootingAssetContainer </td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e55 ">sfi_GetServicesByAccountIdUsingApex (IP)</td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e58 ">pagesize, offset, accountId, statusFilter, productFamilyFilter,
            searchValue</td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e61 ">
            <code>{"pagesize" : 6, "offset": 2, "accountId" : "001B000001RTui1IAD",
                "statusFilter":, "productFamilyFilter":, "searchValue": }</code>
          </td>

          <td data-label="Tab/Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e65 ">NA</td>

          <td data-label="Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e68 "><a name="comms_customization_of_components_used_by_service_troubleshooting_flow_in_comms_service_console__ul_m1b_13g_xdc"><!-- --></a>
            <ul id="comms_customization_of_components_used_by_service_troubleshooting_flow_in_comms_service_console__ul_m1b_13g_xdc">
              <li><samp class="filepath">sfi_GetServicesByAccountIdUsingApex</samp> (IP): Get Assets to
                display in the Select Asset page according to all the filters and search
                values</li>

              <li><samp class="filepath">SFIDisputeManagmentAssetContainer </samp>(flexcard): Session
                Variables (offset, pagesize): Configure Assets to display in per page</li>

            </ul>
          </td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e71 ">Flexcard to display a list of Assets</td>

        </tr>
        <tr class="">
          <td data-label="OmniScript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e49 ">IPToCreateEngagementInteraction</td>

          <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e52 ">NA</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e55 ">sfi_CreateEngagementInteraction (IP)</td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e58 ">AccountId, Status, CommunicationChannel</td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e61 ">
            <code>{"AccountId":, "Status":"New", "CommunicationChannel":"Voice
                Call"}</code>
          </td>

          <td data-label="Tab/Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e65 ">NA</td>

          <td data-label="Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e68 ">NA</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e71 ">IP to create new engagement Interaction</td>

        </tr>
        <tr class="">
          <td data-label="OmniScript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e49 ">IPToCreateEngagementTopic</td>

          <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e52 ">NA</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e55 ">sfi_CreateEngagementTopic (IP)</td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e58 ">EngagementId, TopicName</td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e61 ">
            <code>{"EngagementId": "", "TopicName": "Service
              Troubleshooting"}</code>
          </td>

          <td data-label="Tab/Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e65 ">NA</td>

          <td data-label="Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e68 ">NA</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e71 ">IP to create new engagement topic</td>

        </tr>
        <tr class="">
          <td data-label="OmniScript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e49 ">IPToFetchServiceDetails</td>

          <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e52 ">NA</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e55 ">sfi_GetServicesByAssetId (IP)</td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e58 ">AssetId</td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e61 ">
            <code>{"AssetId": ""}</code>
          </td>

          <td data-label="Tab/Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e65 ">NA</td>

          <td data-label="Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e68 ">NA</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e71 ">IP to fetch particular asset details</td>

        </tr>
        <tr class="">
          <td data-label="OmniScript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e49 ">IPToFetchBillingInfo</td>

          <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e52 ">NA</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e55 ">sfi_GetBillingAccountStatus (IP)</td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e58 ">Id</td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e61 ">
            <code>{"Id":}</code>
          </td>

          <td data-label="Tab/Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e65 ">NA</td>

          <td data-label="Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e68 ">NA</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e71 ">IP to fetch the Account Status</td>

        </tr>
        <tr class="">
          <td data-label="OmniScript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e49 ">DataRaptorToFetchOutages</td>

          <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e52 ">NA</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e55 ">SFIGetOutageDetails (DR)</td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e58 ">NA</td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e61 ">NA</td>

          <td data-label="Tab/Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e65 ">NA</td>

          <td data-label="Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e68 ">NA</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e71 ">IP to fetch all the Incidents</td>

        </tr>
        <tr class="">
          <td data-label="OmniScript Step" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d32138e49 ">AccountAndNetworkStatus</td>

          <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e52 ">SFITroubleshootingCustomerAndAssetDetailsCard (flexcard)</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e55 ">NA</td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e58 ">NA</td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e61 ">NA</td>

          <td data-label="Tab/Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e65 ">Account &amp; Network Status</td>

          <td data-label="Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e68 ">NA</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e71 ">Flexcard to display the Customer and Asset details</td>

        </tr>
        <tr class="">
          <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e52 ">SFITroubleshootingAccountStatusCheck (flexcard)</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e55 ">NA</td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e58 ">NA</td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e61 ">NA</td>

          <td data-label="Tab/Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e65 ">Account &amp; Network Status</td>

          <td data-label="Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e68 ">NA</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e71 ">Flexcard to display Account , Billing and Payment Status for
            Troubleshooting</td>

        </tr>
        <tr class="">
          <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e52 ">SFITroubleshootingOutageDetails (flexcard)</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e55 ">sfi_TroubleshootingGetOutageData (IP)</td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e58 ">pagesize, offset</td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e61 ">
            <code>{"pagesize" : 2, "offset": 0}</code>
          </td>

          <td data-label="Tab/Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e65 ">Account &amp; Network Status</td>

          <td data-label="Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e68 "><a name="comms_customization_of_components_used_by_service_troubleshooting_flow_in_comms_service_console__ul_krg_mjg_xdc"><!-- --></a>
            <ul id="comms_customization_of_components_used_by_service_troubleshooting_flow_in_comms_service_console__ul_krg_mjg_xdc">
              <li><samp class="filepath">sfi_TroubleshootingGetOutageData(IP)</samp>: Get Incidents to
                display in the Outage Details information</li>

              <li><samp class="filepath">SFITroubleshootingOutageDetails</samp>(flexcard): Session Variables
                (offset, pagesize): Configure Outages to display in per page</li>

            </ul>
          </td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e71 ">Flexcard to display a list of Outages</td>

        </tr>
        <tr class="">
          <td data-label="OmniScript Step" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d32138e49 ">ServiceTroubleshooting</td>

          <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e52 ">SFITroubleshootingServiceCheck (flexcard)</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e55 ">NA</td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e58 ">NA</td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e61 ">NA</td>

          <td data-label="Tab/Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e65 ">Service Troubleshooting</td>

          <td data-label="Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e68 ">NA</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e71 ">Flexcard to display Service Status for Troubleshooting</td>

        </tr>
        <tr class="">
          <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e52 ">SFITroubleshootingUsageDetailsProgressBar (flexcard)</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e55 ">NA</td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e58 ">NA</td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e61 ">NA</td>

          <td data-label="Tab/Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e65 ">Service Troubleshooting</td>

          <td data-label="Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e68 ">NA</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e71 ">Flexcard to display the usage consumption details</td>

        </tr>
        <tr class="">
          <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e52 ">SFITroubleshootingUsageDetailsContainer (flexcard)</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e55 ">sfi_TroubleshootingGetUsageConsumptionData (IP)</td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e58 ">NA</td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e61 ">NA</td>

          <td data-label="Tab/Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e65 ">Service Troubleshooting</td>

          <td data-label="Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e68 "><a name="comms_customization_of_components_used_by_service_troubleshooting_flow_in_comms_service_console__ul_bxk_fkg_xdc"><!-- --></a>
            <ul id="comms_customization_of_components_used_by_service_troubleshooting_flow_in_comms_service_console__ul_bxk_fkg_xdc">
              <li><samp class="filepath">SFITroubleshootingUsageDetailsContainer</samp> (flexcard): Show
                service usage consumption details using UI progress bar</li>

              <li><samp class="filepath">sfi_TroubleshootingGetUsageConsumptionData</samp> (IP): IP to
                fetch the usage consumption details</li>

            </ul>
          </td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e71 ">Flexcard to display the usage consumption details for a paticular service</td>

        </tr>
        <tr class="">
          <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e52 ">SFITroubleShootingCasesContainer (flexcard)</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e55 ">sfi_GetCases (IP)</td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e58 ">accountId, offset, pagesize, fields, statusFilter, typeFilter, closedBeforeDays,
            sortDirection, sortByField</td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e61 ">
            <code>{"accountId": "001B000001RTui1IAD", "offset":, "pagesize":, "fields":
                "Id, Status, CaseNumber, Type, Subject, CreatedDate, ClosedDate", "statusFilter":,
                "typeFilter":, "closedBeforeDays": 30, "sortDirection":,
              "sortByField":}</code>
          </td>

          <td data-label="Tab/Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e65 ">Service Troubleshooting</td>

          <td data-label="Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e68 "><a name="comms_customization_of_components_used_by_service_troubleshooting_flow_in_comms_service_console__ul_nt3_4kg_xdc"><!-- --></a>
            <ul id="comms_customization_of_components_used_by_service_troubleshooting_flow_in_comms_service_console__ul_nt3_4kg_xdc">
              <li><samp class="filepath">SFITroubleShootingCasesContainer</samp> (flexcard): Show all the
                case details for a particular account. </li>

              <li><samp class="filepath">sfi_GetCases (IP)</samp>: IP to fetch all the open cases with
                respect to an account with status and type filters</li>

            </ul>
          </td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e71 ">Flexcard to display all the open and recently closed cases </td>

        </tr>
        <tr class="">
          <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e52 ">SFITroubleShootingCases (flexcard)</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e55 ">NA</td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e58 ">NA</td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e61 ">NA</td>

          <td data-label="Tab/Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e65 ">Service Troubleshooting</td>

          <td data-label="Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e68 ">NA</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e71 ">Flexcard to list the open cases for a particular account</td>

        </tr>
        <tr class="">
          <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e52 ">SFITroubleshootingDiagnosticToolPerformance (flexcard)</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e55 ">sfi_TroubleshootingGetServiceTestData (IP)</td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e58 ">serviceDetails, jobId</td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e61 ">
            <code>{"serviceDetails":, "jobId":}Service Troubleshooting</code>
          </td>

          <td data-label="Tab/Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e65 ">Service Troubleshooting</td>

          <td data-label="Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e68 "><a name="comms_customization_of_components_used_by_service_troubleshooting_flow_in_comms_service_console__ul_mbv_zkg_xdc"><!-- --></a>
            <ul id="comms_customization_of_components_used_by_service_troubleshooting_flow_in_comms_service_console__ul_mbv_zkg_xdc">
              <li><samp class="filepath">SFITroubleshootingDiagnosticToolPerformance</samp> (flexcard):
                Flexcard to display all the states of Polling like loading, success, failure</li>

              <li><samp class="filepath">sfi_TroubleshootingGetServiceTestData </samp>(IP): IP to fetch the
                Line test data</li>

            </ul>
          </td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e71 ">Flexcard to display Diagnostic tool result and other related metrics for
            Troubleshooting</td>

        </tr>
        <tr class="">
          <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e52 ">SFITroubleshootingDiagnosticTestResultContainer (flexcard)</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e55 ">NA</td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e58 ">NA</td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e61 ">NA</td>

          <td data-label="Tab/Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e65 ">Service Troubleshooting</td>

          <td data-label="Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e68 ">NA</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e71 ">Flexcard to show the success creen for Diagnostic result</td>

        </tr>
        <tr class="">
          <td data-label="OmniScript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e49 ">CaseCreation</td>

          <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e52 ">NA</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e55 ">NA</td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e58 ">NA</td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e61 ">NA</td>

          <td data-label="Tab/Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e65 ">Case Creation</td>

          <td data-label="Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e68 ">NA</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e71 ">OS step to display all the escalation form details and fields</td>

        </tr>
        <tr class="">
          <td data-label="OmniScript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e49 ">CreateCaseIP</td>

          <td data-label="Flexcard" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e52 ">&nbsp;</td>

          <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e55 ">sfi_TroubleshootingCreateCase (IP)</td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e58 ">svcCatalogItemDefApiName, account_id, comments, subject, problemType,
            description, status, priority</td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e61 ">
            <code>{ "account_id": "001B000001RTui1IAD", "subject": "Norther Trail
                Outfitters - Business Internet Essential - Service Outages", "problemType":
                "Problem", "description": "Service : Business Internet Essential Troubleshooting
                Status: Slow Connection Speed Download Speed : 25/250Mbps Upload Speed : 25/250 Mbps
                Signal Strength : 20dBm Latency : 1ms", "comments": "Some Internal Comments goes
                here ....", "status": "New", "priority": "Medium", "assetId": "02iWt000000V2ITIA0",
                "svcCatalogItemDefApiName":
              "Communication_Troubleshooting_Process"}</code>
          </td>

          <td data-label="Tab/Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e65 ">To configure which Service Process Studio to invoke, navigate to
            <samp class="filepath">CreateCaseIP</samp> in the <samp class="filepath">sfi/Troubleshooting</samp>
            OS. Then, in the Remote Properties section, set the
            <samp class="filepath">svcCatalogItemDefApiName</samp> field.
          </td>

          <td data-label="Customization" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e68 ">NA</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d32138e71 ">IP to create case. This IP internally calls specified Service Process Studio
            which is specified in svcCatalogItemDefApiName input.</td>

        </tr>
      </tbody>
    </table>