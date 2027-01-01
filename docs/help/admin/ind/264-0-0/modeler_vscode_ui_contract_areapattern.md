---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cef5599bbc55843b77a708157fa49270f33bb440439356838444c3ffe1607b86
title: areaPattern
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ui_contract_areapattern.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contract_areapattern.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1962578a94ef740575b51206e837a9c2c434a45be407060732e92d8aff83f285
description: This table describes the values that the attribute areaPattern supports.
products:
  - Consumer Goods
release: "264"
---
# areaPattern

This table describes the values that the attribute areaPattern supports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8400e63">areaPattern</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8400e66">Child Elements</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8400e69">Remarks</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="areaPattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e63 ">ButtonGridArea</td>

            <td data-label="Child Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e66 ">One or more number of <code>ImageButton</code>
              elements.</td>

            <td data-label="Remarks" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e69 ">Defines a grid that contains any number of buttons. The layout of the grid and the
              number of rows and columns depends on the device, device operating system, and device
              orientation.</td>

          </tr>
          <tr class="">
            <td data-label="areaPattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e63 ">FilterElementArea</td>

            <td data-label="Child Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e66 ">Any element</td>

            <td data-label="Remarks" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e69 ">Defines a special area used to contain the filter elements used in the <code>FilteredViewAreaSection</code> pattern.</td>

          </tr>
          <tr class="">
            <td data-label="areaPattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e63 ">GroupedElementsArea</td>

            <td data-label="Child Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e66 "> Any element</td>

            <td data-label="Remarks" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e69 ">Defines a special area used to contain <code>GroupElement</code>.</td>

          </tr>
          <tr class="">
            <td data-label="areaPattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e63 ">MultiArea</td>

            <td data-label="Child Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e66 ">Multiple Area elements</td>

            <td data-label="Remarks" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e69 ">Defines a special area that acts as a container for multiple areas. Each of these
              areas can be selected and shown by using <code>SelectAreaor</code>
              and <code>ValidateAndSelectAreaelement</code>.</td>

          </tr>
          <tr class="">
            <td data-label="areaPattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e63 ">SingleElementArea</td>

            <td data-label="Child Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e66 "> One arbitrary element</td>

            <td data-label="Remarks" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e69 ">Defines an area that contains one arbitrary UI control. Typically used for <code>GroupedList</code> controls.</td>

          </tr>
          <tr class="">
            <td data-label="areaPattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e63 ">TabElementArea</td>

            <td data-label="Child Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e66 "> Any element</td>

            <td data-label="Remarks" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e69 "> Defines an area used in a tabbed view area pattern. It contains <code>TabSelectorcontrol</code>.</td>

          </tr>
          <tr class="">
            <td data-label="areaPattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e63 ">WelcomeArea</td>

            <td data-label="Child Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e66 "> Only the element called Welcome</td>

            <td data-label="Remarks" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e69 ">Defines a special area that contains a welcome message for the user. It’s only used on
              the main menu page.</td>

          </tr>
          <tr class="">
            <td data-label="areaPattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e63 ">LoginArea</td>

            <td data-label="Child Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e66 ">
              <p> Only two elements:</p>
              <ul>
                <li>GroupElement</li>
                <li>ImageButton</li>
              </ul>
            </td>

            <td data-label="Remarks" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e69 ">Defines a special area that contains the UI controls necessary to authenticate a user.
              It’s only used on the login page. </td>

          </tr>
          <tr class="">
            <td data-label="areaPattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e63 ">Card</td>

            <td data-label="Child Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e66 ">
              <p> One or more of these elements:</p>
              <ul>
                <li>CardContainer</li>
                <li>SyncCardContainer</li>
                <li>NavigationMenuContainer</li>
              </ul>
            </td>

            <td data-label="Remarks" class="slds-cell-wrap" style="vertical-align:top;" headers="d8400e69 ">Defines an area that arranges card containers by dividing the available area into
              columns.</td>

          </tr>
        </tbody>
      </table>