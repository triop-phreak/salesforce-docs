---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 017d007b8ba6c11b36e101b83b45e1bb2a40f1d6b207778507b5f838cf200f4e
title: Configure the Vlocity Action Toolbar (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_the_vlocity_action_toolbar.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_the_vlocity_action_toolbar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 693a82d7b9330c4149886d9beaf8ee55acd4d161dfd537c6a17b87ef35666114
description: For the managed package runtime, configure the optional properties that control the toolbar layout and the available actions.
products:
  - Omnistudio
release: "264"
---
# Configure the Vlocity Action Toolbar (Managed Package)

For the managed package runtime, configure the optional properties that control the toolbar layout and the available actions.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)

Important The Vlocity Action Toolbar is no longer updated or enhanced. If you use Vlocity Actions and have Managed Package Runtime enabled, display Vlocity Actions in a Flexcard instead. You can configure up to 70 Vlocity Actions for a Flexcard.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d264452e51">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d264452e57">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d264452e51 ">
            <p style="margin-bottom:0;">Record Id </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d264452e57 ">
            <p style="margin-bottom:0;">To enable the toolbar to automatically use the ID of the record page it's
              on, leave the Record Id property empty. To display actions associated with a
              specific record ID, enter the record ID.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d264452e51 ">
            <p style="margin-bottom:0;">Style </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d264452e57 ">
            <p style="margin-bottom:0;">Select a <strong class="uicontrol">horizontal</strong> or
              <strong class="uicontrol">vertical</strong> layout. The default is
              <strong class="uicontrol">horizontal</strong>.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d264452e51 ">
            <p style="margin-bottom:0;">Object Type </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d264452e57 ">
            <p style="margin-bottom:0;">Select the objects whose actions have specific Applicable Types. Applicable
              Types determine the objects from which you want the action to launch. See
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_actions.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, Vlocity Actions are automatically generated URLS that launch Vlocity Omniscripts, Vlocity Cards components, web pages, or external applications. Actions are typically specific to a given object type, such as Account, Contact, Policy, or Asset.">Vlocity Actions (Managed Package)</a>. For example,
              enter <kbd>Account,Policy_c</kbd> to display Vlocity Actions
              that can only launch from an account or policy record page. The default is
              <kbd>Home</kbd>.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d264452e51 ">
            <p style="margin-bottom:0;">Display On </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d264452e57 ">
            <p>To
              limit to Vlocity Actions that only display on specific platforms. Select
              from one of these options.</p>
            <ul>
              <li><strong>All</strong>: For actions that display on both web client and mobile.</li>

              <li><strong>Web Client</strong>: Default. Actions display only on the Salesforce web
                client.</li>

              <li><strong>Mobile</strong>: For actions that display online on the mobile app.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d264452e51 ">
            <p style="margin-bottom:0;">Link Type </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d264452e57 ">
            <p>To specify where the action is launched from, enter a comma-separated list
              without spaces. For example, to display actions that launch Omniscripts and
              specific URLs, enter <kbd>Other,Omniscript</kbd>.</p>
            <ul>
              <li><strong>CommunityURL</strong>: Launches an Experience Cloud site page.</li>

              <li><strong>Omniscript</strong>: Launches an Omniscript.</li>

              <li><strong>Other</strong>: Launches a specific URL.</li>

              <li><strong>ConsoleCards</strong>: Launches a Salesforce Classic card.</li>

              <li><strong>LEXConsoleCards</strong>: Launches a Lightning Experience Console card in a
                subtab.</li>

              <li><strong>Document</strong>: Launches a Contracts Document.</li>

              <li><strong>Layout</strong>: Launches a Card Layout page.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d264452e51 ">
            <p style="margin-bottom:0;">Community Page </p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d264452e57 ">
            <p style="margin-bottom:0;">If Link Type is <strong class="uicontrol">CommunityURL</strong>, enter the name of the
              Experience Cloud site page you created to display Omniscripts.</p>
          </td>

        </tr>
      </tbody>
    </table>