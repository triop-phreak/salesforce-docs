---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a70664626e42430623e021c561138ff1fd2e14a059ef835553941e7c709bd145
title: Flexcards Actions Reference (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_flexcards_actions_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_actions_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 412332ce355f8c55f752f41c775da02b9e6ec306c0d578bd3e1544a0b3e2530c
description: For the managed package runtime, select from multiple ways to execute an action from a Flexcard. Create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.
products:
  - Omnistudio
release: "264"
---
# Flexcards Actions Reference (Managed Package)

For the managed package runtime, select from multiple ways to execute an action from a Flexcard. Create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

See [Add Actions to a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_an_action_to_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, add up to six actions to a Flexcard to launch or update an Omniscript, navigate to a web page or application, display a flyout, fire an event, or update data field values. For example, add an action on an account Flexcard that when clicked, displays the contact information for the account.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18676e58">
              <p style="margin-bottom:0;">Action Type Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18676e64">
              <p style="margin-bottom:0;">Description</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18676e70">
              <p style="margin-bottom:0;">Reference</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Action Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e58 ">
              <p style="margin-bottom:0;">Card</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e64 ">
              <p style="margin-bottom:0;">Perform Card level actions, such as reload, update datasource, set values, remove, and select cards.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e70 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Action Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e58 ">
              <p style="margin-bottom:0;">Custom Event</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e64 ">
              <p style="margin-bottom:0;">Fire a Custom Event to notify the parent Flexcard of an event occurring.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e70 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Action Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e58 ">
              <p style="margin-bottom:0;">Data</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e64 ">
              <p style="margin-bottom:0;">Trigger a data source from an action to get data from a server or post data to a server.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e70 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Action Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e58 ">
              <p style="margin-bottom:0;">PubSub Event</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e64 ">
              <p style="margin-bottom:0;">Fire a PubSub Event to notify another component on a page or application of an event occurring.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e70 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Action Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e58 ">
              <p style="margin-bottom:0;">Flyout</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e64 ">
              <p style="margin-bottom:0;">Display additional information from a Child Card, Omniscript, or Custom LWC in a window or popover.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e70 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Action Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e58 ">
              <p style="margin-bottom:0;">Navigate</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e64 ">
              <p style="margin-bottom:0;">Add actions directly on a card by selecting a Target URL or a <a href="https://developer.salesforce.com/docs/component-library/documentation/lwc/reference_page_reference_type" target="_blank">PageReference Type</a> that enables navigation within Lightning Experience, within Communities, or to an external web address</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e70 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Action Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e58 ">
              <p style="margin-bottom:0;">Omniscript</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e64 ">
              <p style="margin-bottom:0;">Launch an Omniscript from a Flexcard.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e70 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Action Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e58 ">
              <p style="margin-bottom:0;">Vlocity Action</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e64 ">
              <p style="margin-bottom:0;">Launch Vlocity Omniscripts, components, web pages, or external applications from a reusable <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_actions.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, Vlocity Actions are automatically generated URLS that launch Vlocity Omniscripts, Vlocity Cards components, web pages, or external applications. Actions are typically specific to a given object type, such as Account, Contact, Policy, or Asset.">Vlocity Action</a>.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e70 ">

            </td>

          </tr>
          <tr class="">
            <td data-label="Action Type Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e58 ">
              <p style="margin-bottom:0;">Update Omniscript</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e64 ">
              <p style="margin-bottom:0;">Update an Omniscript from a Flexcard embedded as a custom LWC in an Omniscript.</p>
            </td>

            <td data-label="Reference" class="slds-cell-wrap" style="vertical-align:top;" headers="d18676e70 ">

            </td>

          </tr>
        </tbody>
      </table>