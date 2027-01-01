---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f5c135d38f012f661d1702899d11f53cf7d04da8dc29818437ac1060e5701d1
title: Adding a Custom Action to an LWC Card (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_adding_a_custom_action_to_an_lwc_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_adding_a_custom_action_to_an_lwc_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13a8c4f48cb98e3477ec963396c95d1343876aa0598a113b93ef127891c5130f
description: For the managed package runtime, add actions directly on a card with Custom Actions. Custom Actions perform faster than standard Vlocity Actions but have fewer configuration options. For reusable actions with additional configuration options, see Vlocity Actions.
products:
  - Omnistudio
release: "264"
---
# Adding a Custom Action to an LWC Card (Managed Package)

For the managed package runtime, add actions directly on a card with Custom Actions. Custom Actions perform faster than standard Vlocity Actions but have fewer configuration options. For reusable actions with additional configuration options, see Vlocity Actions.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Beginning with the Summer '19 release, Vlocity supports Salesforce's Lightning Web Components programming model with Vlocity Lightning Web Components. Vlocity Lightning Web Components include components, functionalities, and templates exclusive to LWC Cards.

In the code samples below, replace NameSpace with your org's Vlocity namespace prefix. See [Viewing the Namespace and Package Version of Omnistudio for Managed Packages (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_viewing_the_namespace_and_version_of_the_omnistudio_vlocity_package.htm&release=264.0.0&type=5 "For the managed package runtime, to check the namespace and version of your Omnistudio for Managed Packages installation.").

1. Open a card from the Vlocity Cards tab and click **Add Custom Action** in the card state.
    
    ![Add Custom Action highlighted in image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/cards_custom_action.png)
2. In the **Id** field, to distinguish the action from other actions in the card designer, enter a unique name. For example, ActiveAccountUpdate.
3. In the **Display Name** field, enter the name to display to the user. For example, **Update Account**.
4. In the **URL** field, enter the URL to which the action links. See [Target URL and URL Parameters (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_target_url_and_url_parameters.htm&release=264.0.0&type=5 "For the managed package runtime, to launch Vlocity Omniscripts, Vlocity Cards components, web pages, or external applications from a Vlocity Action, enter an Apex page, or a URL with parameters as the Target URL. LWC components, such as LWC Omniscripts, LWC Cards, and Flexcards, are not URL addressable and so can't be accessed directly from a URL and must embedded on a page.").
5. Beginning with Vlocity Insurance and Health Winter '20 and Vlocity CME Winter '20, in LWC Cards, Custom Actions support Salesforce PageReference Types that enable navigation within Lightning Experience, within Communities, or to an external web address. See [PageReference Types](https://developer.salesforce.com/docs/component-library/documentation/lwc/reference_page_reference_type).
    
    From the **Target Type** drop-down, select a page reference type:
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/choose_target_type.png)
    
    **App**: Navigates to a standard or custom app available from the App Launcher in an org.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e152">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e158">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e152 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">App Target</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e158 ">
                  <p style="margin-bottom:0;">The app that you are navigating to. Pass either the appId or
                    appDeveloperName to the appTarget.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e152 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Type</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e158 ">
                  <p style="margin-bottom:0;">The standard or custom app available from the App Launcher.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e152 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Action Name</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e158 ">
                  <p style="margin-bottom:0;">Enter the name of the action.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e152 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">API Name</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e158 ">
                  <p style="margin-bottom:0;">Enter the API name of the app.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e152 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">RecordId</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e158 ">
                  <p style="margin-bottom:0;">Enter the record Id of the record to navigate to.</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    **Login**: Navigate to a page for authentication into a community.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e277">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e283">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e277 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Target Actions</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e283 ">
                  <p style="margin-bottom:0;">Enter a valid action name to call.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e277 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Target Parameters</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e283 ">
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Add Parameters</strong> to pass contextual data
                    as key-value pairs. See <a href="https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.use_navigate_add_params_url" target="_blank">Add Query Parameters</a>.</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    **Component**: Navigates to a Lightning component or a Lightning Web Component, such as a card or an Omniscript.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e354">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e360">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e354 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Component Name</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e360 ">
                  <p style="margin-bottom:0;">Enter the component name. For example, <kbd><var>NameSpace</var>__vlocityLWCOmniWrapper</kbd>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e354 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Target Parameters</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e360 ">
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Add Parameters</strong> to pass contextual data
                    as key-value pairs. For example, enter parameters to get a specific
                    Omniscript and set the layout type to Newport Designing System
                    instead. In the first key-value pair, enter <kbd><var>NameSpace</var>__target</kbd> as the key and
                    <kbd>NameSpace:GetAccountDetails</kbd> as the value.
                    In the second key-value pair, enter <kbd>layout</kbd>
                    as the key and <kbd>newport</kbd> as the value.
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
    
    **Knowledge Article**: Navigates to a Knowledge Article.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e446">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e452">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e446 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Article URL</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e452 ">
                  <p style="margin-bottom:0;">Enter the&nbsp;article's <code>urlName</code>.
                    For example, <kbd>Client-Updates</kbd>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e446 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Target Article Type</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e452 ">
                  <p>Enter the API name of the Knowledge Article record. For example,
                    <kbd>client_updates</kbd>.
                  </p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                        <p>In Lightning Knowledge, standard record types replace custom
                          article types.</p>
                      </div>
                    </div>
                  </div>
                </td>

              </tr>
            </tbody>
          </table>
    
    **Object**: Navigates to a standard or custom object.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e532">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e538">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e532 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Object API Name</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e538 ">
                  <p style="margin-bottom:0;">Enter the API name of the standard Salesforce object or custom
                    object. For example, <kbd>Account</kbd> for a standard
                    object, or <kbd><var>NameSpace</var>_Application__c</kbd> for a
                    custom object.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e532 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Target Action</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e538 ">
                  <p style="margin-bottom:0;">Enter action names to call. Valid values are
                    <kbd>home</kbd>, <kbd>list</kbd> and
                    <kbd>new</kbd>. See <a href="https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.reference_page_reference_type" target="_blank">PageReference Types</a>.
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
    
    **Record**: Navigates to a record.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e623">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e629">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e623 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Object API Name</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e629 ">
                  <p style="margin-bottom:0;">Enter the API name of the object, such as
                    <kbd>Account</kbd>.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e623 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Target Action</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e629 ">
                  <p style="margin-bottom:0;">Enter a valid action name to call. Valid values are
                    <kbd>clone</kbd>, <kbd>view</kbd>, and
                    <kbd>edit</kbd>. Communities do not support clone or
                    edit.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e623 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Target Id</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e629 ">
                  <p style="margin-bottom:0;">Enter the record <kbd>ID</kbd>.</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    **Record Relationship**: Navigates to a relationship on a particular record. Only related lists are supported.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e726">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e732">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e726 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Object API Name</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e732 ">
                  <p style="margin-bottom:0;">Enter the API name of the object, such as
                    <kbd>Account</kbd>.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e726 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Target Action</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e732 ">
                  <p style="margin-bottom:0;">Enter the valid action name to call. A valid value is
                    <kbd>view</kbd>.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e726 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Target Id</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e732 ">
                  <p style="margin-bottom:0;">Enter the record ID that defines the relationship, such as an
                    account's case record Id.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e726 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Target Relationship</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e732 ">
                  <p style="margin-bottom:0;">Enter the API name of the related object, such as
                    <kbd>Case</kbd>.
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
    
    **Named Page**: Navigates to a standard Lightning page with a unique name.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e842">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e848">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e842 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Page Name</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e848 ">
                  <p style="margin-bottom:0;">Enter the name of a standard page in Lightning Experience. For
                    example, enter <kbd><var>NameSpace</var>__VlocityCardHome</kbd> to
                    navigate to the Vlocity Cards tab or <kbd>home</kbd> to
                    navigate to the landing page of your org.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e842 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Target Parameters</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e848 ">
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Add Parameters</strong> to pass contextual data
                    as key-value pairs. See <a href="https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.use_navigate_add_params_url" target="_blank">Add Query Parameters</a>.</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    **Navigation Item**: Navigates to a Custom Tab. Visualforce tabs, web tabs, Lightning Pages, and Lightning Component tabs are supported.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e927">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e933">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e927 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Custom Tab Name</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e933 ">
                  <p style="margin-bottom:0;">Enter a custom tab name, such as <kbd><var>NameSpace</var>_Households</kbd> for a
                    Vlocity managed tab or <kbd>Console_Home</kbd> for an
                    unmanaged tab.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e927 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Target Parameters</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e933 ">
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Add Parameters</strong> to pass contextual data
                    as key-value pairs. See <a href="https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.use_navigate_add_params_url" target="_blank">Add Query Parameters</a>.</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    **Web Page**: Navigates to a web address.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e1012">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e1018">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e1012 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">URL</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e1018 ">
                  <p style="margin-bottom:0;">Enter an external web address, such as
                    <kbd>https://vlocity.com/</kbd>.
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
    
    **Community Named Page**: Navigates to a Community page.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e1068">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142972e1074">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e1068 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Community Page Name</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e1074 ">
                  <p style="margin-bottom:0;">Enter a community page name. For example,
                    <kbd>contactsupport</kbd> directs to the community
                    url + '/contactsupport'.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e1068 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Target Parameters</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d142972e1074 ">
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Add Parameters</strong> to pass contextual data
                    as key-value pairs. See <a href="https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.use_navigate_add_params_url" target="_blank">Add Query Parameters</a>.</p>
                </td>

              </tr>
            </tbody>
          </table>
6. (Optional) Enter values for these properties:
    
    - **Vlocity Icon**: Select a Vlocity icon or an [SLDS icon](https://www.lightningdesignsystem.com/icons/) to display next to the action link. For a complete list of Vlocity Icons, go to the Vlocity Actions tab, open any action, and click the **Vlocity Icons** header label to reveal the list of icons.
    - **Open URL in**: Select **Current Window** or **New Tab/Window** to indicate where to open the URL.

What’s next: To configure the action to invoke an Apex class, see [Configuring Action Options (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configuring_action_options.htm&release=264.0.0&type=5 "For the managed package runtime, configure additional options for Vlocity Actions, Omniscript Actions, and Custom Actions on a card state by enabling the Action Options feature.").