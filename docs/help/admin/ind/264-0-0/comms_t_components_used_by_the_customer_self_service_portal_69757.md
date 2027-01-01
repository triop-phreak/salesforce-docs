---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88720f51dab8cad75b6411a71ddb15d0afad3525fa2fe0f254d80c0ab6e4c9fb
title: Components Used by the Customer Self-Service Portal (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_components_used_by_the_customer_self_service_portal_69757.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_components_used_by_the_customer_self_service_portal_69757.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f9e4b81fa204bccd1035cbcdd235640f774c128cc16095d491197b4e11c0c75
description: The customer self-service portal is built with FlexCards that use Integration Procedures to fetch and display the required data. Review the FlexCards used in each section or page of the customer self-service portal. The table includes information about their data sources, required inputs, sample inputs, and the pages that the FlexCards are used in. These FlexCards are responsive in desktop, tablet, and mobile versions.
products:
  - Communications
release: "264"
---
# Components Used by the Customer Self-Service Portal (Managed Package)

The customer self-service portal is built with FlexCards that use Integration Procedures to fetch and display the required data. Review the FlexCards used in each section or page of the customer self-service portal. The table includes information about their data sources, required inputs, sample inputs, and the pages that the FlexCards are used in. These FlexCards are responsive in desktop, tablet, and mobile versions.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

You can customize the customer self-service portal by adding or removing FlexCards or by modifying the Integration Procedures that are used as the data source by various FlexCards. You can also reuse the existing FlexCards in your custom pages as required. For information about working with FlexCards, see

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note

In this release, the custom Newport CSS is applied on the individual FlexCards. So if you want to change the theme of the customer self-service portal, then you can change it individually for each of the FlexCards.

We've not applied the global Newport CSS to Multiplay Subscription Management due to an issue with the global Newport CSS on the Salesforce Communities front, which was fixed in Summer '22. Since the issue has now been fixed, you can apply the Newport CSS globally. For more information, see

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note

Wrapper components act as containers for multiple FlexCards.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33593e67">
            <p style="margin-bottom:0;">Flex Card</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33593e73">
            <p style="margin-bottom:0;">Used In</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33593e79">
            <p style="margin-bottom:0;">Data Source (Integration Procedures)</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33593e85">
            <p style="margin-bottom:0;">Required Input</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33593e91">
            <p style="margin-bottom:0;">Sample Input</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p style="margin-bottom:0;">sfi_SelfServiceLoginPage</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Login page</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p>sfi_UserLogin from custom LWC Utility</p>
            <p style="margin-bottom:0;">(b2cCmexSelfServiceLogin)</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <ul>
              <li>
                <p>UserName</p>
              </li>

              <li>
                <p>Password</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
UserName: msmtest@mailinator.com,
Password: Test@1234
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p>sfi_SelfServicePortalResetPasswordWrapper</p>
            <p style="margin-bottom:0;">(This component is used to reset the password.)</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Login page</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">sfi_SendResetPasswordLinkIP</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <ul>
              <li>
                <p>Email</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
“Email”: “lakshmipm@test.com”
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p style="margin-bottom:0;">sfi_SelfServiceHomeWrapper</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Home page</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">IP calling from utility LWC (b2cCmexSelfServiceUtility) - sfi_TopNavData</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <ul>
              <li>
                <p>Interaction ID</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
InteractionId: a0j5e000002rJ93AAE
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p>sfi_SelfServiceTopNavigationBar</p>
            <p style="margin-bottom:0;">(This component is a static component. The navigation bar is a header.)</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Home page</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p>sfi_SelfServiceAssetOverviewWrapper</p>
            <p style="margin-bottom:0;">(This component is a static component.)</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Home page</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p>sfi_SelfServiceManageActions</p>
            <p style="margin-bottom:0;">(This component is a static component.)</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Home page</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p>sfi_SelfServiceAssetWrapper</p>
            <p style="margin-bottom:0;">(This component acts as a container for the Asset Viewer page.)</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Service page (the Account Record page).</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">IP calling from utility LWC (b2cCmexSelfServiceUtility) - sfi_TopNavData</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <ul>
              <li>
                <p>Interaction ID</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
InteractionId: a0j5e000002rJ93AAE
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p>sfi_SelfServiceTopNavigationBar</p>
            <p style="margin-bottom:0;">(This component is a static component. The navigation bar is a header.)</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Service page (the Account Record page).</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p>sfi_SelfServiceBreadCrumbs</p>
            <p style="margin-bottom:0;">(This component is used to navigate between different pages in the portal.)</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Service page (the Account Record page).</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">sfi_FetchParentAssetDetails</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <ul>
              <li>
                <p>Asset ID</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
 “AssetId”: “02i5e00000025P7AAI”
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p>sfi_SelfServiceAssetViewerParentCard</p>
            <p style="margin-bottom:0;">(This component acts as a container for the Asset Viewer.)</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Service page (the Account Record page).</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">sfi_AssetViewerDetailsFromInteraction</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <ul>
              <li>
                <p>Record ID</p>
              </li>

              <li>
                <p>The current page, offset, and page size are used by the API to configure the Load More feature (button).</p>
              </li>

              <li>
                <p>The page size tells how many assets to load.</p>
              </li>

              <li>
                <p>The current page is 1 by default.</p>
              </li>

              <li>
                <p>The offset is 0 by default</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
 “accountId”: “01i5e00000025P7AAI”,
 “currentPage”: 1,
 “offset”: 0,
 “pagesize”: 5
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p>sfi_SelfServiceWrapperServiceDetailsPage</p>
            <p style="margin-bottom:0;">(This component acts as a container for the components used in the Service Details page.)</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Service Details page (the Asset Record page).</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">IP calling from utility LWC (b2cCmexSelfServiceUtility) - sfi_TopNavData</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <ul>
              <li>
                <p>Interaction ID</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
InteractionId: a0j5e000002rJ93AAE
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p style="margin-bottom:0;">sfi_SelfServiceTopNavigationBar</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Service Details page (the Asset Record page).</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p>sfi_SelfServiceBreadCrumbs</p>
            <p style="margin-bottom:0;">(This component is used to navigate between different pages in the portal.)</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Service Details page (the Asset Record page).</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">sfi_FetchParentAssetDetails</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <ul>
              <li>
                <p>Asset ID</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
 “AssetId”: “02i5e00000025P7AAI”
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p style="margin-bottom:0;">sfi_SelfServiceAssetInformation</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Service Details page (the Asset Record page).</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">(sfi_FetchAndSaveAssetDetails)</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <ul>
              <li>
                <p>Asset ID</p>
              </li>

              <li>
                <p>IsSaveMode, which is true if the Integration Procedure is saving data and false if the Integration Procedure is fetching data.</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
 “AssetId”: “01i5e00000025P7AAI”,
 “IsSaveMode”: false
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p style="margin-bottom:0;">sfi_SelfServiceBillingInformation</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Service Details page (the Asset Record page).</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">sfi_GetBillingInfoDetails</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <ul>
              <li>
                <p>Asset ID</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
 “assetId”: “01i5e00000025P7AAI”
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p>sfi_SelfServiceBillingTermInfo</p>
            <p style="margin-bottom:0;">(This component shows the term of the product.)</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Service Details page (the Asset Record page).</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">sfi_GetContractTermDetails</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <ul>
              <li>
                <p>Asset ID</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
 “assetId”: “01i5e00000025P7AAI”
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p style="margin-bottom:0;">sfi_SelfServiceCashBalance</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Service Details page (the Asset Record page).</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">sfi_AssetCashBalance</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <ul>
              <li>
                <p>Asset ID</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
 “AssetId”: “01i5e00000025P7AAI”
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p>sfi_SelfServiceUsageWrapper</p>
            <p style="margin-bottom:0;">(This component shows the usage details of the service.)</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Service Details page (the Asset Record page).</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">sfi_FetchUsageDetailsFromMatrixx</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <ul>
              <li>
                <p>Asset ID</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
 “AssetId”: “01i5e00000025P7AAI”
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p>sfi_BroadbandUsageWrapper</p>
            <p style="margin-bottom:0;">(This component shows the internet usage details.)</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Service Details page (the Asset Record page).</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">sfi_GetBroadbandUsageDetails</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <ul>
              <li>
                <p>Asset ID</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
 “assetId”: “01i5e00000025P7AAI”
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p>sfi_SelfServiceTopupWrapper</p>
            <p style="margin-bottom:0;">(This component shows the top-up details.)</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Service Details page (the Asset Record page).</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">sfi_FetchPastTopUps</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <ul>
              <li>
                <p>Asset ID</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
 “AssetId”: “01i5e00000025P7AAI”
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p>sfi_SelfServiceAddonContainer</p>
            <p style="margin-bottom:0;">(This component shows the add-on details.)</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Service Details page (the Asset Record page).</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">sfi_FetchPastAddons</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <ul>
              <li>
                <p>Asset ID</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
 “AssetId”: “01i5e00000025P7AAI”
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p>sfi_SelfServiceAssetInclusionwrapper</p>
            <p style="margin-bottom:0;">(This component shows the Inclusion details.)</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Service Details page (the Asset Record page).</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">sfi_GetImmediateChildAssetDetails</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <ul>
              <li>
                <p>Asset ID</p>
              </li>

              <li>
                <p>UserType</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
 “AssetId”: “01i5e00000025P7AAI”,
 “UserType”, “Customer”
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p>sfi_SelfServiceBundleWrapper</p>
            <p style="margin-bottom:0;">(This component shows the Bundle details.)</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Service Details page (the Asset Record page).</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">sfi_GetImmediateChildAssetDetails</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <ul>
              <li>
                <p>Asset ID</p>
              </li>

              <li>
                <p>UserType</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
 “AssetId”: “01i5e00000025P7AAI”,
 “UserType”, “Customer”
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flex Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e67 ">
            <p>sfi_SelfServiceServiceDetailswrapper</p>
            <p style="margin-bottom:0;">(This component shows the service details.)</p>
          </td>

          <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e73 ">
            <p style="margin-bottom:0;">The Service Details page (the Asset Record page).</p>
          </td>

          <td data-label="Data Source (Integration Procedures)" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e79 ">
            <p style="margin-bottom:0;">sfi_GetAssetAttributeDetails</p>
          </td>

          <td data-label="Required Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e85 ">
            <ul>
              <li>
                <p>Asset ID</p>
              </li>

            </ul>
          </td>

          <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d33593e91 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
 “AssetId”: “01i5e00000025P7AAI”
}</code></pre>
          </td>

        </tr>
      </tbody>
    </table>