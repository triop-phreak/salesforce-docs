---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e46afff6e01a14047717dca403b6f652ff1812807d42fa5e02173662036a0dcb
title: Preview and Debug a Flexcard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_preview_a_flexcard_41051.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_preview_a_flexcard_41051.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9135d8c845ecf888f077bc71bfe1756d7c46a01b706db5162b52b608ea959b49
description: Preview a Flexcard's appearance and test its functionality before you publish it to a Lightning page or to a page in an Experience Builder Aura site. Review how the Flexcard looks on multiple devices and test the functionality of interactive elements such as actions. Debug the Flexcard's data output, events, actions, and more.
products:
  - Omnistudio
release: "264"
---
# Preview and Debug a Flexcard

Preview a Flexcard's appearance and test its functionality before you publish it to a Lightning page or to a page in an Experience Builder Aura site. Review how the Flexcard looks on multiple devices and test the functionality of interactive elements such as actions. Debug the Flexcard's data output, events, actions, and more.

1. From the App Launcher, find and select **Flexcards**.
2. From the list page, select a Flexcard version.
3. Click **Preview**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    The Navigate and Omniscript actions don’t work in preview. To view them, add them to a Lightning or Experience Builder page.
4. If needed, add test parameters and enter this information:
    1. In **Key**, enter a context variable that controls how the data is displayed on the Flexcard. For example, enter pagelimit to update how many pages the Flexcard displays for a data table element.
    2. In **Value**, enter a test value. For example, if the key is pagelimit, enter 2 to show up to two pages on the Flexcard.
5. If needed, select another device from the devices picklist to test the Flexcard’s responsiveness.
6. If needed, identify potential issues at run time by reviewing how the data source populates the elements on the rendered cards by inspecting the JSON code.
    
    The values in the JSON code refresh when you interact with the Flexcard on the canvas, such as when you enter data or click an action element.
7. If needed, access the action debugger and drill down into a data source to review its logs and related events.
    
    The action debugger helps you understand the Flexcard’s client- and server-side actions and event requests and responses by providing information such as:
    
    - The configuration, status, and responses of parent and child data sources.
    - The data source type and relevant settings, such as delay time from the `config` property.
    - Whether the data source successfully returns data in the `status` field, and the returned data in the `response` field.
    - The response of each action or event executed on the Flexcard. For example, your Flexcard has a pubsub event that passes data. An event listener on the same Flexcard updates a data field with the passed value. View the pubsub event action and the set values action logs by clicking the Pubsub Event action link on the action debugger. Action logs include data that’s relevant to the action type. For example, a pubsub event action log includes `channel`, `event`, and `inputMap`. A set values action log includes `fields` and `response`.
8. If needed, click ![Copy to clipboard icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/copy_to_clipboard_icon.png) to copy a log.
9. When the Flexcard is ready, click ![Refresh icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/refresh_icon.png) to reset the data JSON. Omnistudio doesn’t reset the changes that you make on the action debugger.
10. Activate the Flexcard.

- **[Data JSON](https://help.salesforce.com/s/articleView?id=xcloud.os_preview_a_flexcard_41051.htm&release=264.0.0&type=5)**  
    Use the Data JSON feature in the Flexcard Designer's Preview tab to see how your data source populates the elements on the rendered cards of your Flexcard component. Detect potential issues at run time. The Data JSON panel updates when you interact with the Flexcard, such as when entering data in an input field or clicking an actionable item.

## Data JSON

Use the Data JSON feature in the Flexcard Designer's Preview tab to see how your data source populates the elements on the rendered cards of your Flexcard component. Detect potential issues at run time. The Data JSON panel updates when you interact with the Flexcard, such as when entering data in an input field or clicking an actionable item.

The following table lists the Data JSON's available objects and the information each object provides:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109347e260">
                <p style="margin-bottom:0;">Object</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109347e266">
                <p style="margin-bottom:0;">Description</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109347e260 ">
                <p style="margin-bottom:0;">cards</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109347e266 ">
                <p dir="ltr">Information about rendered cards based on the data displayed and
                  the state conditions that you configure. The StateName object under each
                  card indicates its state.</p>
                <p dir="ltr">If the Flexcard has a child Flexcard, the JSON code only shows the
                  child Flexcard’s name.</p>
                <p style="margin-bottom:0;" dir="ltr">For example, if a Flexcard displays information about an account
                  and the data source returns three accounts with no conditions applied, then
                  the cards object shows three card objects. Each card includes the card's
                  state name, data fields, attributes, and child Flexcards. The uniqueKey
                  distinguishes the card objects from each other.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109347e260 ">
                <p style="margin-bottom:0;">dataSource</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109347e266 ">The array of records returned from the data source and the Flexcard setup,
                such as the data source type and delay time. The available settings depend on
                your data source type. The config object contains information about an updated
                data source triggered by an action. The records object contains information
                about the returned records for each data source.</td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109347e260 ">
                <p style="margin-bottom:0;">Label</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109347e266 ">
                <p style="margin-bottom:0;">Custom labels fetched for the Flexcard.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109347e260 ">
                <p style="margin-bottom:0;">Params</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109347e266 ">
                <p style="margin-bottom:0;">Salesforce page parameters such as the namespace.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109347e260 ">
                <p style="margin-bottom:0;">recordId</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109347e266 ">
                <p style="margin-bottom:0;">ID of the Flexcard page as shown in the URL of the page when you set up the
                  Flexcard.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109347e260 ">
                <p style="margin-bottom:0;">Session</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109347e266 ">Session variables that you set on the Flexcard.</td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109347e260 ">
                <p style="margin-bottom:0;">TestParams</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109347e266 ">
                <p style="margin-bottom:0;">Test parameters that you set on the Flexcard.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109347e260 ">
                <p style="margin-bottom:0;">theme</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109347e266 ">
                <p style="margin-bottom:0;">Flexcard theme.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109347e260 ">
                <p style="margin-bottom:0;">title</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109347e266 ">
                <p style="margin-bottom:0;">Flexcard name.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d109347e260 ">
                <p style="margin-bottom:0;">User</p>
              </td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109347e266 ">
                <p style="margin-bottom:0;">Information about the logged-in user.</p>
              </td>

            </tr>
          </tbody>
        </table>