---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76baaa7dc0f1f653bb332eae72b246bcd59934c12f5d6d6b9cb53ac2f810551c
title: Create the Display Cockpit Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_create_display_cockpit_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_create_display_cockpit_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 494b0849143e5eccaef6eb178c8f424a3521978b3f034afc02b927cbe071b772
description: Add a simple empty cockpit card to the Your Day cockpit. This cockpit card forms the base card. You can model additional functionalities on this cockpit card
products:
  - Consumer Goods
release: "264"
---
# Create the Display Cockpit Card

Add a simple empty cockpit card to the Your Day cockpit. This cockpit card forms the base card. You can model additional functionalities on this cockpit card

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38635e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38635e38 ">To customize CG Cloud offline mobile app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38635e38 ">Customizer, Developer</td>

          </tr>
        </tbody>
      </table>

Add the new cockpit card to the UI definition or user interface contract of the Your Day cockpit.

1. Identify the UI contract that corresponds to the Your Day cockpit page. Run this command in the Chrome debugger console window:`Framework.getProcessContext().__attachedUI`.
    
    For the Your Day page, the search returns this UI contract: `Application::CockpitUI`
2. In VS Code based Modeler, search for and open the Application\_CockpitUI.userinterface.xml contract .
3. Copy the code snippets in the table to the sections of the UI contract after the `User welcome card` section.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <thead class="slds-text-title_caps ">
              <tr><th class="slds-cell-wrap" scope="col" id="d38635e97">Component</th>
              <th class="slds-cell-wrap" scope="col" id="d38635e100">Description</th>
            </tr></thead>
            <tbody><tr class="">
              <td class="slds-cell-wrap" data-label="Component" headers="d38635e97">CardContainer</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d38635e100">Wrapper around the cockpit card. Name of the card: <code>DisplayCard</code>.
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;CardContainer name="DisplayCard"&gt;</code></pre>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Component" headers="d38635e97">Resource Title</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d38635e100">Title string (static label) for the
                card.
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;Resource target="Title" type="Label" id="DisplayCardTitle" defaultLabel="Displays" /&gt;</code></pre>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Component" headers="d38635e97">Resource Information</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d38635e100">Information or static title for the
                card.
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;Resource target="Information" type="Label" id="DisplayCardInfo" defaultLabel="Info / Counter" /&gt;</code></pre>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Component" headers="d38635e97">Binding <code>IsReadyToLoad</code></td>
              <td class="slds-cell-wrap" data-label="Description" headers="d38635e100">Dynamic flag that indicates that all needed data is loaded to render the card
                UI.
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;Binding target="IsReadyToLoad" type="Text" binding="ProcessContext::CardDisplay_DataLoaded" bindingMode="ONE_WAY" /&gt;</code></pre>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Component" headers="d38635e97">Binding <code>DisplayedSubcomponentName</code></td>
              <td class="slds-cell-wrap" data-label="Description" headers="d38635e100">Dynamic string that defines the subcomponent name. Subcomponents are a second
                component or UI element in the card container that you can use. For example, you can
                use subcomponents to show a message instead of a list if there’s no data to show.
                This is the typical use of subcomponents in the CG Cloud offline mobile app.
                <p><strong>Important:</strong> Make sure that the
                  <code>DisplayedSubcomponentName</code> binding has a valid value at
                  runtime.
                </p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;Binding target="DisplayedSubcomponentName" type="Text" binding="ProcessContext::CardDisplay_SubComponentName" bindingMode="ONE_WAY" /&gt;</code></pre>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Component" headers="d38635e97">Visible Roles</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d38635e100">The CG Cloud offline mobile app uses a role concept to react to specific user
                roles. For example, you can hide buttons, menu entries, cockpit cards and other UI
                elements based on roles. For this use case, the card is independent of any roles.
                <code>&lt;VisibilityRoles allRoles="true"
                /&gt;</code>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Component" headers="d38635e97">Events</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d38635e100">You must load some data by using a process contract to load the data to
                appear on the card. Define the <code>LoadContainerData</code> event name in the UI and configure this event in the
                process contract.
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;Events&gt;
  &lt;LoadContainerData event="CardDisplay_loadData" /&gt;
&lt;/Events&gt;</code></pre>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Component" headers="d38635e97">NoDataMessage</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d38635e100">Use the <code>NoDataMessage</code> UI Plugin as a sub
                component to show a message, see the <code>DisplayedSubcomponentName</code> binding. This component has a static main text
                that is rendered in bold, a static sub-text that is rendered in standard font, and a
                small icon before the text.
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;NoDataMessage name="CardNoDataMessageUiPlugin"&gt;
  &lt;Bindings&gt;
    &lt;Resource target="maintext" type="Label" id="MyNoCardNoDataMainText" 
     defaultLabel="No data available " /&gt;
    &lt;Resource target="subtext" type="Label" id="MyNoCardNoDataSubText" 
     defaultLabel="relax and enjoy the sun!" /&gt;
    &lt;Resource target="infoIcon" type="Image" id="Done" /&gt;
  &lt;/Bindings&gt;
&lt;/NoDataMessage&gt;
</code></pre>
              </td>
            </tr>
          </tbody></table>
    
    ```
    <!-- Display Card START->
       <CardContainer name="DisplayCard">
            <Bindings>
                 <!-- Title and counter -->
                 <Resource target="Title" type="Label" id="DisplayCardTitle" defaultLabel="Displays" />
                 <Resource target="Information" type="Label" id="DisplayCardInfo" defaultLabel="Info / Counter" />
                 <!-- Data loaded flag (by setting this card gets rendered) ->
                 <Binding target="IsReadyToLoad" type="Text" binding="ProcessContext::CardDisplay_DataLoaded" bindingMode="ONE_WAY" />
                 <! -- Subcomponent (e.g. used for no data message) ->
                 <Binding target="DisplayedSubcomponentName" type="Text" binding="ProcessContext::CardDisplay_SubComponentName" bindingMode="ONE_WAY" />
           </Bindings>
            <VisibilityRoles allRoles="true" />
            <Events>
                 <LoadContainerData event="CardDisplay_loadData" />
            </Events>
            <! -- No Data Message Subcomponent -->
            <NoDataMessage name="CardNoDataMessageUiPlugin">
                 <Bindings>
                      <Resource target="maintext" type="Label" id="MyNoCardNoDataMainText" defaultLabel="No data available " />
                      <Resource target="subtext" type="Label" id="MyNoCardNoDataSubText" defaultLabel="relax and enjoy the sun!" />
                      <Resource target="infoIcon" type="Image" id="Done" />
                 </Bindings>
           </NoDataMessage>
       </CardContainer>
       <!-- Display Card END ->
    ```
4. Save your changes.