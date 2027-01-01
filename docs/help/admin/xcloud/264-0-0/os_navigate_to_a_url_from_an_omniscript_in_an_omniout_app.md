---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38b5a945d5bb2bf6c9a7f33e6096b78b6b9e316ba8420f37f25dbbb2b3573bc4
title: Navigate to a URL from an Omniscript in an OmniOut App (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_navigate_to_a_url_from_an_omniscript_in_an_omniout_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_to_a_url_from_an_omniscript_in_an_omniout_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb520363ebd0ea18f7142918dd98ae7eff9b7b66c787b3c1fa98caadf47ba8f9
description: For the managed package runtime, direct users to different URLs from an Omniscript in an OmniOut app using the Navigate Action. Configure endpoints in the Navigate Action and create redirects for the URLs in your OmniOut app. OmniOut supports all Navigate Action types, including URL generation and browser location updates. Application authors must decide how to handle the generated URLs based on the project's unique requirements.
products:
  - Omnistudio
release: "264"
---
# Navigate to a URL from an Omniscript in an OmniOut App (Managed Package)

For the managed package runtime, direct users to different URLs from an Omniscript in an OmniOut app using the Navigate Action. Configure endpoints in the Navigate Action and create redirects for the URLs in your OmniOut app. OmniOut supports all Navigate Action types, including URL generation and browser location updates. Application authors must decide how to handle the generated URLs based on the project's unique requirements.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

Configure a Navigate Action. See [Navigate Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_action.htm&release=264.0.0&type=5 "For the managed package runtime, navigate to various Salesforce experiences from Omniscript using the Navigate Action element.").

1. View the generated URL format for each of these Navigate Action page reference types:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d306402e71">
                  <p style="margin-bottom:0;">Page Reference Type</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d306402e77">
                  <p style="margin-bottom:0;">Format</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d306402e83">
                  <p style="margin-bottom:0;">URL Example</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e71 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">App</strong>
                  </p>
                </td>

                <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e77 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>/{appName}/{pageReference}</code></pre>
                </td>

                <td data-label="URL Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e83 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>/vlocity-digital-studio/omni-script-home</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e71 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Knowledge Article</strong>
                  </p>
                </td>

                <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e77 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>/{articleType}/{articleURL}</code></pre>
                </td>

                <td data-label="URL Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e83 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>/vlocity-ins-knowledge/new-test</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e71 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Lightning Component</strong>
                  </p>
                </td>

                <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e77 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>/cmp/{componentName}?{...targetParameters}</code></pre>
                </td>

                <td data-label="URL Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e83 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>/cmp/exampleComponent?c__exampleParameter=ABC123</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e71 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Login Page</strong>
                  </p>
                </td>

                <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e77 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>/login </code></pre>
                  <p>OR</p>
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>/logout</code></pre>
                </td>

                <td data-label="URL Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e83 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>/login</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e71 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Named Page</strong>
                  </p>
                </td>

                <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e77 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>/{pageName}?{...targetParameters}</code></pre>
                </td>

                <td data-label="URL Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e83 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>/home</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e71 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Navigation Item</strong>
                  </p>
                </td>

                <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e77 ">
                  <p style="margin-bottom:0;">Navigation items, such as tabs, transform the item name into
                    kebab-case.</p>
                </td>

                <td data-label="URL Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e83 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>/my-custom-tab</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e71 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Object Page</strong>
                  </p>
                </td>

                <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e77 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>/o/{sObjectApiName}/home?{...targetParameters}</code></pre>
                </td>

                <td data-label="URL Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e83 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>/o/case/home</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e71 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Record Page</strong>
                  </p>
                </td>

                <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e77 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>/r/{sObjectApiName}?id={objectId}{...targetParameters}</code></pre>
                </td>

                <td data-label="URL Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e83 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>/r/account?id=0012E00001qF0l2QAC</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e71 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Record Relationship Page</strong>
                  </p>
                </td>

                <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e77 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>/r/{sObjectApiName}?id={objectId}&amp;rel={relationshipApiName}</code></pre>
                </td>

                <td data-label="URL Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e83 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>/r/case?id=0012E00001qF0l2QAC&amp;rel=CaseComments</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e71 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Vlocity Omniscript</strong>
                  </p>
                </td>

                <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e77 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>/vlocityomniscript/{OmniScriptComponentName}</code></pre>
                </td>

                <td data-label="URL Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e83 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>/vlocityomniscript/demoNavigateActionEnglish</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Page Reference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e71 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Web Page</strong>
                  </p>
                </td>

                <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e77 ">
                  <p style="margin-bottom:0;">A web URL. Navigate Action doesn’t format Web Page URLs.</p>
                </td>

                <td data-label="URL Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d306402e83 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;https://trailhead.salesforce.com&gt;</code></pre>
                </td>

              </tr>
            </tbody>
          </table>
2. (Optional) If your application has a predetermined URL structure that doesn’t match the generated URL, take these steps to redirect the URLs:
    
    1. In the OmniOut project, create this file ./src/modules/vlocityoverride/redirects.js
    2. In redirect.js, add a map object to contain your redirect mappings.
        
        ```
        const redirects = new  Map([
        
        ]);
        
        export default redirects;
        ```
    3. In the redirects object, add a key that maps the generated URL and a value representing the transformed URL. Each key and value must start with `/`. For example, map any Navigate action that generates the URL **/home** to **/my-custom-home**.
        
        ```
        const redirects = new  Map([
           ['/home','/my-custom-home']
        ]);
        
        export default redirects;
        ```
    4. (Optional) Include wildcards in your URL to redirect all object pages to a single page. For example, redirect case object and case record navigate actions to a single page with the endpoint **/case**. Each of these generated URLs: **/o/case/home**, **/r/case?id=0012E00001qF0l2QAC**, and **/r/case?id=0012E00001qF0l2QAC&rel=CaseComments** would point to **/case**. The URL parameters for each generated URL are preserved.
        
        ```
        const redirects = new  Map([
            ['/home','/my-custom-home'],
            ['/*/case', '/case']
        ]);
        ```

What’s next:

- If you’re deploying your OmniOut app to Adobe Experience Manager application, see [Add Omniscripts to Adobe Experience Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_omniscripts_to_adobe_experience_manager.htm&release=264.0.0&type=5 "For the managed package runtime, add Omniscripts to Adobe Experience Manager using OmniOut. Omniscripts hosted in AEM require a Salesforce connection to send data between servers.").
- If you're not deploying to Adobe Experience Manager, see [Move OmniOut into Your App (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_move_omniout_into_your_app.htm&release=264.0.0&type=5 "For the managed package runtime, generate a compiled dist folder to move OmniOut into your app project before deploying your app to a content management system.").