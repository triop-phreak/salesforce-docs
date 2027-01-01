---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72510f46a6d626851c30f91e1427e07a0afdd1a6e141b8b1091c0f3f5e6b53c2
title: pagePattern
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_pagepattern.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_pagepattern.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8051262d4f0d7d12cf3069eeae1f5406610288983058818de1d275d65e573629
description: The value of the pagePattern attribute determines which section types and how many you can use within a page.
products:
  - Consumer Goods
release: "264"
---
# pagePattern

The value of the pagePattern attribute determines which section types and how many you can use within a page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

A page contains a PageHeader element and one or more sections depending on the pagePattern attribute.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69073e54">pagePattern</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69073e57">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69073e60">Allowed Sections</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="pagePattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d69073e54 ">SingleSectionPage</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69073e57 ">This page pattern describes a situation where a single section fills the entire page.
            This section is named <code>masterSection</code>. This indirectly
            states that the whole page is visible on all devices and isn’t split across multiple device
            screens. No additional logic is contained in this pattern.</td>

          <td data-label="Allowed Sections" class="slds-cell-wrap" style="vertical-align:top;" headers="d69073e60 ">masterSection</td>

        </tr>
        <tr class="">
          <td data-label="pagePattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d69073e54 ">SingleSectionDialogPage</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69073e57 ">This page pattern is similar to the single section page pattern, but the page is
            displayed in a pop-up dialog instead.</td>

          <td data-label="Allowed Sections" class="slds-cell-wrap" style="vertical-align:top;" headers="d69073e60 ">masterSection</td>

        </tr>
        <tr class="">
          <td data-label="pagePattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d69073e54 ">MasterDetailSectionPage</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69073e57 ">
            <p>This page pattern is used when data in one section influences data in another section.
              The page using this pattern has the following sections:</p>
            <ul>
              <li><code>masterSection</code></li>
              <li><code>detailSection</code></li>
            </ul>
            <p>This page pattern also includes two data sources that must be linked to data in the
              process context. Whenever the data in the master data source changes, a special event is
              triggered to notify the detail data source of the change. </p>
            <p style="margin-bottom:0;">A typical use case for this
              page pattern is a list view that contains overview data and a detail section that contains
              detailed information about the selected item.</p>
          </td>

          <td data-label="Allowed Sections" class="slds-cell-wrap" style="vertical-align:top;" headers="d69073e60 ">PageHeader, masterSection, and detailSection</td>

        </tr>
        <tr class="">
          <td data-label="pagePattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d69073e54 ">MultiSectionPage</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69073e57 ">This page pattern consists of two horizontal sections that have no dependencies between
            them, which is dissimilar to the master detail section page pattern. This page pattern makes
            it possible to dynamically display a second section with an area whose area pattern is
            MultiArea. An example of this page pattern in the core app is in the <code>Call::AgendaWeeklyView</code> UI contract. There, the <code>CallCalendar</code> UI control is initially displayed in full screen
            mode. If the user selects a relevant menu item, the second section becomes visible and is
            displayed next to the call calendar.</td>

          <td data-label="Allowed Sections" class="slds-cell-wrap" style="vertical-align:top;" headers="d69073e60 ">masterSection and planningSection</td>

        </tr>
        <tr class="">
          <td data-label="pagePattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d69073e54 ">SplitScreenPage</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69073e57 ">
            <p>This page pattern makes it possible to model a two-section page for a phone form
              factor. The user can switch between displaying the <code>leftSection</code>, for example, a list, and the <code>rightSection</code>, for example, a map. Unlike the master detail section page pattern,
              the two sections aren’t dependent.</p>
            <p>The <code>SplitScreenButtons</code> element as a child of the page pattern enables a mobile device
              user to switch between the two sections. It contains two buttons, each of which can have its
              own label and icon. No events are to be handled for the button; the switching is handled by
              the framework.</p>
            <p style="margin-bottom:0;">A typical use case for this pattern is on a mobile device form factor,
              where it isn’t always possible to display two sections side by side. For example, it isn’t
              possible to display a list of calls (the Call Calendar daily view) and the map
              simultaneously. </p>
          </td>

          <td data-label="Allowed Sections" class="slds-cell-wrap" style="vertical-align:top;" headers="d69073e60 ">leftSection and rightSection</td>

        </tr>
      </tbody>
    </table>

- **[onBackDiscardV2 Attribute](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_onbackdiscardv2_attribute.htm&release=264.0.0&type=5)**  
    Use the `onBackDiscardV2` attribute to exit a setup flow without validation or saving. When `onBackDiscardV2` is set to `true`, pressing the back button ends the current process without saving data or user changes, closes the flow UI, and reverts to the previous process without returning any values.
- **[showNavigation Attribute](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_pagepattern_shownavigationattribute.htm&release=264.0.0&type=5)**  
    The showNavigation attribute is supported in these page patterns (within the UI contracts):