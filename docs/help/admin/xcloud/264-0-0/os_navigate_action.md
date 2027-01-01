---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 119620e6b0441cc5681597688469f584cdfbdd7a84d0efafc9121db70aec83de
title: Navigate Action (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_navigate_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5ca521bb01b9ad0aa4b27e4394b304c2798a6a18c141c7192a38e8a5faa529f
description: For the managed package runtime, navigate to various Salesforce experiences from Omniscript using the Navigate Action element.
products:
  - Omnistudio
release: "264"
---
# Navigate Action (Managed Package)

For the managed package runtime, navigate to various Salesforce experiences from Omniscript using the Navigate Action element.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Drag the Navigate Action into the Omniscript's structure panel.
    - If the Navigate Action renders in a Step, it becomes a clickable button.
    - If the Navigate Action is between Steps, it fires automatically.
2. If the Navigate Action renders in a Step:
    1. Determine the style of the button by selecting an [SLDS Button variant](https://lightningdesignsystem.com/components/buttons/).
        
        In addition to SLDS Button variants, you can select **Link** to render the Navigate Action as an HTML anchor tag.
    2. Display an [SLDS Icon](https://lightningdesignsystem.com/icons/) in the button by entering the Icon name in the **Icon Name** field.
        
        For example, to add the standard\_account Icon, enter Standard:Account.
3. If desired, replace the existing entry in the browser history by setting the **Replace** checkbox to **Yes**.
    
    If **Replace** is set to **Yes**, users can’t navigate back to the Omniscript.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    By default, a Navigate Action in a Console App opens the PageReference type in a new subtab. If you use more than one Navigate Action, only the first Navigate Action redirects to a new tab. Even if the Replace checkbox is deselected, subsequent Navigate Actions replace the tab.
    
    But if the Replace checkbox is deselected, the page reference doesn’t replace existing entries in the browser history. Users can navigate back and forth between Omniscripts in the tab.
    
    After a Navigate Action completes, the Steps and other Omniscript elements that follow it run. However, if the user navigates away from the Omniscript, an asynchronously invoked Integration Procedure stops running.
4. To send messages from the Omniscript to separate Lightning web components, check **LWC PubSub Message?** and add a message key-value pair.
    
    Each Navigate Action must pass all required parameters to subsequent Lightning web components. For example, the first Navigate Action passes the `c__ContextId` parameter to a second Omniscript as `c__ContextId=ContextId`. A Navigate Action in the second Omniscript passes the parameter to a third Omniscript as `c__ContextId=%ContextId%`. All Navigate Actions must continue to pass the parameter to subsequent Omniscripts for as long as the parameter is needed.
5. To fire events from the Navigate Action, pass an event to the Omniscript in the URL parameter `c__vlocEvents`. The Navigate Action element must have the checkbox property **LWC PubSub Message?** enabled to fire the event.
6. Determine the Salesforce experience that the Navigate Action directs to by selecting a **PageReference type**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d330137e184">
                  <p style="margin-bottom:0;">PageReference Type</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d330137e190">
                  <p style="margin-bottom:0;">Description</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d330137e196">
                  <p style="margin-bottom:0;">Task Documentation</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="PageReference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e184 ">
                  <p style="margin-bottom:0;">App</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e190 ">
                  <p style="margin-bottom:0;">
                    Direct users from an Omniscript to a standard App, a custom App,
                    or a page within an App. Connected apps aren’t supported.
                  </p>
                </td>

                <td data-label="Task Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e196 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="PageReference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e184 ">
                  <p style="margin-bottom:0;">Component</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e190 ">
                  <p style="margin-bottom:0;">
                    Navigate from an Omniscript to an Aura or Lightning web component.
                  </p>
                </td>

                <td data-label="Task Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e196 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="PageReference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e184 ">
                  <p style="margin-bottom:0;">Current Page</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e190 ">
                  <p style="margin-bottom:0;">
                    Trigger a page update on the Current Page after a user completes
                    an Omniscript.
                  </p>
                </td>

                <td data-label="Task Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e196 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="PageReference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e184 ">
                  <p style="margin-bottom:0;">Knowledge Article</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e190 ">
                  <p style="margin-bottom:0;">
                    Display a Knowledge Article in an Omniscript.
                  </p>
                </td>

                <td data-label="Task Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e196 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="PageReference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e184 ">
                  <p style="margin-bottom:0;">Login or Logout</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e190 ">
                  <p style="margin-bottom:0;">
                    Direct users from an Omniscript to a Community Login or Logout page.
                  </p>
                </td>

                <td data-label="Task Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e196 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="PageReference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e184 ">
                  <p style="margin-bottom:0;">Named Page</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e190 ">
                  <p style="margin-bottom:0;">
                    Navigate from an Omniscript to a Named Page or a Community Named Page.
                  </p>
                </td>

                <td data-label="Task Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e196 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="PageReference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e184 ">
                  <p style="margin-bottom:0;">Navigation Item</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e190 ">
                  <p style="margin-bottom:0;">
                    Navigate from an Omniscript to a page that displays mapped content on a CustomTab.
                  </p>
                </td>

                <td data-label="Task Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e196 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="PageReference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e184 ">
                  <p style="margin-bottom:0;">Object</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e190 ">
                  <p style="margin-bottom:0;">
                    Navigate from an Omniscript to a standard or custom Object page.
                  </p>
                </td>

                <td data-label="Task Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e196 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="PageReference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e184 ">
                  <p style="margin-bottom:0;">Omniscript by pageReference Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e190 ">
                  <p style="margin-bottom:0;">
                    Navigate to an Omniscript by using a Vlocity Omniscript pageReference type.</p>
                </td>

                <td data-label="Task Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e196 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="PageReference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e184 ">
                  <p style="margin-bottom:0;">Record</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e190 ">
                  <p style="margin-bottom:0;">
                    Navigate from an Omniscript to a Record page.
                  </p>
                </td>

                <td data-label="Task Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e196 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="PageReference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e184 ">
                  <p style="margin-bottom:0;">Record Relationship</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e190 ">
                  <p style="margin-bottom:0;">
                    Navigate from an Omniscript to a page that interacts with a Record Relationship.
                  </p>
                </td>

                <td data-label="Task Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e196 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="PageReference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e184 ">
                  <p style="margin-bottom:0;">Restart Omniscript</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e190 ">
                  <p style="margin-bottom:0;">Navigate to a new instance of the same Omniscript that resets the Omniscript data.
                  </p>
                </td>

                <td data-label="Task Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e196 ">

                </td>

              </tr>
              <tr class="">
                <td data-label="PageReference Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e184 ">
                  <p style="margin-bottom:0;">Web Page</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e190 ">
                  <p style="margin-bottom:0;">
                    Open an external Web page from an Omniscript.
                  </p>
                </td>

                <td data-label="Task Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d330137e196 ">

                </td>

              </tr>
            </tbody>
          </table>
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    In the LWC Omniscript Designer, the Navigate Action's JSON prop set doesn't contain every property from the Properties section. To add a property, edit the JSON. If a corresponding property exists, it appears in the UI. Don’t edit these properties when using the Edit JSON feature:
    
    - disOnTplt
    - iconPositionOptions
    - loginActionOptions
    - objectActionOptions
    - recordActionOptions
    - replaceOptions
    - targetLWCLayoutOptions
    - targetTypeOptions
    - variantOptions