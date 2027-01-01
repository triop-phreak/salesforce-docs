---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8efe5a4e59224e14c784144348d57eaaf3ac3d1aa2abb8c0db052b4c58c4bd2
title: Components Used by the Agent Console in Multiplay Subscription Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_components_used_by_the_agent_console_in_mobilesubscription_management_69144.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_components_used_by_the_agent_console_in_mobilesubscription_management_69144.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c98219ca27ff96313ddc863961ee3a3e1d0f553da96e79d6e0372399f3dbe5a6
description: The agent console is built using FlexCards that use various Integration Procedures to fetch and save the required data. Here's information about the FlexCards used in each section or page of the agent console.
products:
  - Communications
release: "264"
---
# Components Used by the Agent Console in Multiplay Subscription Management (Managed Package)

The agent console is built using FlexCards that use various Integration Procedures to fetch and save the required data. Here's information about the FlexCards used in each section or page of the agent console.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

You can customize the agent console by adding or removing FlexCards or by modifying the Integration Procedures that are used as the data source by various FlexCards. For information about working with FlexCards, see

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101210e54">
              <p style="margin-bottom:0;">Flex Card</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101210e60">
              <p style="margin-bottom:0;">Data Source</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101210e66">
              <p style="margin-bottom:0;">Required Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101210e72">
              <p style="margin-bottom:0;">Sample Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101210e78">
              <p style="margin-bottom:0;">Used In</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e54 ">
              <p style="margin-bottom:0;">sfi_accountdetails</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e60 ">
              <p style="margin-bottom:0;">sfi_GetProfileDetails</p>
            </td>

            <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e66 ">
              <ul>
                <li>
                  <p>Interaction ID or Asset ID</p>
                </li>

              </ul>
            </td>

            <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e72 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"ContextId": "a0j5e000000oJHSAA2"
}</code></pre>
            </td>

            <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e78 ">
              <p style="margin-bottom:0;">Left column of the Account 360 page and the Asset Record page</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e54 ">
              <p style="margin-bottom:0;">sfi_contactdetails</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e60 ">
              <p style="margin-bottom:0;">sfi_GetProfileDetails</p>
            </td>

            <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e66 ">
              <ul>
                <li>
                  <p>Interaction ID or Asset ID</p>
                </li>

              </ul>
            </td>

            <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e72 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"ContextId": "a0j5e000000oJHSAA2"
}</code></pre>
            </td>

            <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e78 ">
              <p style="margin-bottom:0;">Left column of the Account 360 page and the Asset Record page</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e54 ">
              <p style="margin-bottom:0;">sfi_customerStory</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e60 ">
              <p style="margin-bottom:0;">sfi_GetUserStoryAgentConsole</p>
            </td>

            <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e66 ">
              <ul>
                <li>
                  <p>Interaction ID</p>
                </li>

                <li>
                  <p>StoryContext, which can be Account or Asset</p>
                </li>

                <li>
                  <p>pageSize, which indicates the number of records to return</p>
                </li>

              </ul>
            </td>

            <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e72 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"ObjectId": "a0j5e000000oJHSAA2",
"StoryContext": "Account",
"pageSize": 10
}</code></pre>
            </td>

            <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e78 ">
              <p style="margin-bottom:0;">Left column of the Account 360 page</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e54 ">
              <p style="margin-bottom:0;">sfi_ServicesWrapper</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e60 ">
              <p style="margin-bottom:0;">sfi_GetServicesByInteractionId</p>
            </td>

            <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e66 ">
              <ul>
                <li>
                  <p>InteractionID</p>
                </li>

              </ul>
            </td>

            <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e72 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"InteractionId": "a0j5e000000oJHSAA2"
}</code></pre>
            </td>

            <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e78 ">
              <p style="margin-bottom:0;">Middle column of the Account 360 page</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e54 ">
              <p style="margin-bottom:0;">sfi_AssetViewerParentContainer</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e60 ">
              <p style="margin-bottom:0;">sfi_AssetViewerDetailsFromInteraction</p>
            </td>

            <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e66 ">
              <ul>
                <li>
                  <p>InteractionID</p>
                </li>

                <li>
                  <p>currentPage</p>
                </li>

                <li>
                  <p>pageSize</p>
                </li>

              </ul>
            </td>

            <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e72 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"InteractionId": "a0j5e000000oJHSAA2",
"currentPage": 1,
"pageSize": 5
}</code></pre>
            </td>

            <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e78 ">
              <p style="margin-bottom:0;">Middle column of the Account 360 page</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e54 ">
              <p style="margin-bottom:0;">sfi_ServiceStory</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e60 ">
              <p style="margin-bottom:0;">sfi_GetUserStoryAgentConsole</p>
            </td>

            <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e66 ">
              <ul>
                <li>
                  <p>Asset ID</p>
                </li>

                <li>
                  <p>StoryContext, which can be Account or Asset</p>
                </li>

                <li>
                  <p>pageSize, which indicates the number of records to return</p>
                </li>

              </ul>
            </td>

            <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e72 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"ObjectId": "02i5e000001nZ8xAAE",
"StoryContext": "Asset",
"pageSize": 10
}</code></pre>
            </td>

            <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e78 ">
              <p style="margin-bottom:0;">Left column of the Asset Record page</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e54 ">
              <p style="margin-bottom:0;">sfi_assetdetailswrapper</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e60 ">
              <p style="margin-bottom:0;">sfi_FetchAndSaveAssetDetails</p>
            </td>

            <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e66 ">
              <ul>
                <li>
                  <p>AssetId</p>
                </li>

                <li>
                  <p>IsSaveMode, which is true if the Integration Procedure is saving data and false if the Integration Procedure is fetching data</p>
                </li>

              </ul>
            </td>

            <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e72 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"AssetId": "02i5e000001nZ8xAAE",
"IsSaveMode": "false"
}</code></pre>
            </td>

            <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e78 ">
              <p style="margin-bottom:0;">Middle column of the Asset Record page</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e54 ">
              <p style="margin-bottom:0;">sfi_AssetInformation</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e60 ">
              <p style="margin-bottom:0;">sfi_FetchAndSaveAssetDetails</p>
            </td>

            <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e66 "><a name="comms_t_components_used_by_the_agent_console_in_mobilesubscription_management_69144__uuid-e68b1415-00ee-cff3-3b35-56868573413a_itemizedlist-idm1593281175205588"><!-- --></a>
              <ul id="comms_t_components_used_by_the_agent_console_in_mobilesubscription_management_69144__uuid-e68b1415-00ee-cff3-3b35-56868573413a_itemizedlist-idm1593281175205588">
                <li>
                  <p>Asset ID</p>
                </li>

                <li>
                  <p>IsSaveMode, which is true if the Integration Procedure is saving data and false if the Integration Procedure is fetching data</p>
                </li>

              </ul>
            </td>

            <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e72 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"AssetId": "02i5e000001nZ8xAAE",
"IsSaveMode": "false"
}</code></pre>
            </td>

            <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e78 ">
              <p style="margin-bottom:0;">Middle column of the Asset Record page</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e54 ">
              <p style="margin-bottom:0;">sfi_BillingInformation</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e60 ">
              <p style="margin-bottom:0;">sfi_GetBillingInfoDetails</p>
            </td>

            <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e66 ">
              <ul>
                <li>
                  <p>assetId</p>
                </li>

              </ul>
            </td>

            <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e72 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"assetId": "02i5e000001nZ8xAAE"
}</code></pre>
            </td>

            <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e78 ">
              <p style="margin-bottom:0;">Middle column of the Asset Record page</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e54 ">
              <p style="margin-bottom:0;">sfi_assettermcard</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e60 ">
              <p style="margin-bottom:0;">sfi_GetContractTermDetails</p>
            </td>

            <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e66 ">
              <ul>
                <li>
                  <p>assetId</p>
                </li>

              </ul>
            </td>

            <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e72 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"assetId": "02i5e000001nZ8xAAE"
}</code></pre>
            </td>

            <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e78 ">
              <p style="margin-bottom:0;">Middle column of the Asset Record page</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e54 ">
              <p style="margin-bottom:0;">sfi_AssetCashBalance</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e60 ">
              <p style="margin-bottom:0;">sfi_AssetCashBalance</p>
            </td>

            <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e66 ">
              <ul>
                <li>
                  <p>assetId</p>
                </li>

              </ul>
            </td>

            <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e72 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"assetId": "02i5e000001nZ8xAAE"
}</code></pre>
            </td>

            <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e78 ">
              <p style="margin-bottom:0;">Middle column of the Asset Record page</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e54 ">
              <p style="margin-bottom:0;">sfi_UsageWrapper</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e60 ">
              <p style="margin-bottom:0;">sfi_FetchUsageDetailsFromMatrixx</p>
            </td>

            <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e66 ">
              <ul>
                <li>
                  <p>assetId</p>
                </li>

              </ul>
            </td>

            <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e72 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"assetId": "02i5e000001nZ8xAAE"
}</code></pre>
            </td>

            <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e78 ">
              <p style="margin-bottom:0;">Middle column of the Asset Record page</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e54 ">
              <p style="margin-bottom:0;">sfi_BroadbandUsageWrapper</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e60 ">
              <p style="margin-bottom:0;">sfi_GetBroadbandUsageDetails</p>
            </td>

            <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e66 ">
              <ul>
                <li>
                  <p>assetId</p>
                </li>

              </ul>
            </td>

            <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e72 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"assetId": "02i5e000001nZ8xAAE"
}</code></pre>
            </td>

            <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e78 ">
              <p style="margin-bottom:0;">Middle column of the Asset Record page</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e54 ">
              <p style="margin-bottom:0;">sfi_assetattributedetails</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e60 ">
              <p style="margin-bottom:0;">sfi_GetAssetAttributeDetails</p>
            </td>

            <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e66 ">
              <ul>
                <li>
                  <p>assetId</p>
                </li>

              </ul>
            </td>

            <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e72 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"assetId": "02i5e000001nZ8xAAE"
}</code></pre>
            </td>

            <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e78 ">
              <p style="margin-bottom:0;">Middle column of the Asset Record page</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e54 ">
              <p style="margin-bottom:0;">sfi_assetinclusionwrapper</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e60 ">
              <p style="margin-bottom:0;">sfi_GetAssetAttributeDetails</p>
            </td>

            <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e66 ">
              <ul>
                <li>
                  <p>assetId</p>
                </li>

              </ul>
            </td>

            <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e72 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"assetId": "02i5e000001nZ8xAAE"
}</code></pre>
            </td>

            <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e78 ">
              <p style="margin-bottom:0;">Middle column of the Asset Record page</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e54 ">
              <p style="margin-bottom:0;">sfi_bundleproductwrapper</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e60 ">
              <p style="margin-bottom:0;">sfi_GetAssetAttributeDetails</p>
            </td>

            <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e66 ">
              <ul>
                <li>
                  <p>assetId</p>
                </li>

              </ul>
            </td>

            <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e72 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"assetId": "02i5e000001nZ8xAAE"
}</code></pre>
            </td>

            <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e78 ">
              <p style="margin-bottom:0;">Middle column of the Asset Record page</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e54 ">
              <p style="margin-bottom:0;">sfi_AddonWrapper</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e60 ">
              <p style="margin-bottom:0;">sfi_FetchPastAddons</p>
            </td>

            <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e66 ">
              <ul>
                <li>
                  <p>assetId</p>
                </li>

              </ul>
            </td>

            <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e72 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"assetId": "02i5e000001nZ8xAAE"
}</code></pre>
            </td>

            <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e78 ">
              <p style="margin-bottom:0;">Middle column of the Asset Record page</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e54 ">
              <p style="margin-bottom:0;">sfi_TopupWrapper</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e60 ">
              <p style="margin-bottom:0;">sfi_FetchPastTopUps</p>
            </td>

            <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e66 ">
              <ul>
                <li>
                  <p>assetId</p>
                </li>

              </ul>
            </td>

            <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e72 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
"assetId": "02i5e000001nZ8xAAE"
}</code></pre>
            </td>

            <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e78 ">
              <p style="margin-bottom:0;">Middle column of the Asset Record page</p>
            </td>

          </tr>
        </tbody>
      </table>

Here's information about the components used by the Alerts feature. For information about how the Alerts feature has been set up and how you can extend it, see [Set Up the Alerts Feature](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_up_the_alerts_feature_69681.htm&release=264.0.0&type=5 "Alerts for fraudulent accounts in the Multiplay Subscription Management agent console uses a Salesforce flow named SFI_CreateFraudRecordAlert.flow. You can replicate and extend the Alerts functionality to create any kind of alerts."). For information on Record Alerts and further customization, see [Record Alerts](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_record_alerts.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101210e871">
              <p style="margin-bottom:0;">Flex Card</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101210e877">
              <p style="margin-bottom:0;">Data Source</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101210e883">
              <p style="margin-bottom:0;">Required Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101210e889">
              <p style="margin-bottom:0;">Sample Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101210e895">
              <p style="margin-bottom:0;">Used In</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e871 ">
              <p style="margin-bottom:0;">sfi_AlertCardParent → sfi_GroupedAlert → sfi_SingleAlert</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e877 ">
              <p style="margin-bottom:0;">sfi_GetAlertForAgentConsole</p>
            </td>

            <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e883 ">
              <p style="margin-bottom:0;">Interaction ID</p>
            </td>

            <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e889 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{"recordId" : "a0j5e000000oJHSAA2",(InteractionId)
"isFSC" : "false",
"childLimit": "2",
"limit": "3"
}</code></pre>
            </td>

            <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e895 ">
              <p style="margin-bottom:0;">Middle column of the Account 360 page.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e871 ">
              <p>sfi_SnoozeAlertFlyout</p>
              <p style="margin-bottom:0;">(Flyout flexcard)</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e877 ">
              <p style="margin-bottom:0;">sfi_SnoozeAlert</p>
            </td>

            <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e883 ">
              <p style="margin-bottom:0;">Interaction ID</p>
            </td>

            <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e889 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{"Id" : "a0j5e000000oJHSAA2",(InteractionId)
"isExternal" : "false"
}</code></pre>
            </td>

            <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e895 ">
              <p style="margin-bottom:0;">Middle column of the Account 360 page.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e871 ">
              <p>sfi_DismissAlertFlyout</p>
              <p style="margin-bottom:0;">(Flyout flexcard)</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e877 ">
              <p style="margin-bottom:0;">sfi_DismissAlert</p>
            </td>

            <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e883 ">
              <p style="margin-bottom:0;">Interaction ID</p>
            </td>

            <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e889 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{"Id" : "a0j5e000000oJHSAA2",(InteractionId)
"isExternal" : "false"
}</code></pre>
            </td>

            <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d101210e895 ">
              <p style="margin-bottom:0;">Middle column of the Account 360 page.</p>
            </td>

          </tr>
        </tbody>
      </table>