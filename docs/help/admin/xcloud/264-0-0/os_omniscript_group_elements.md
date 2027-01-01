---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52a54e6a1211f4464bde8804e46dc2889136f762ee33108d64e0f6f71d6f6999
title: Omniscript Group Elements (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscript_group_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_group_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92286b6382bb630d3e2a828a186b00170d7fb81e1b0d8b76d6e6b2a6ed183cf6
description: For the managed package runtime, this page contains a table explaining the available Omniscript elements listed under the Groups section.
products:
  - Omnistudio
release: "264"
---
# Omniscript Group Elements (Managed Package)

For the managed package runtime, this page contains a table explaining the available Omniscript elements listed under the Groups section.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d248566e49">
            <p style="margin-bottom:0;">Element Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d248566e55">
            <p style="margin-bottom:0;">Element Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d248566e61">
            <p style="margin-bottom:0;">Templates</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d248566e67">
            <p style="margin-bottom:0;">Example</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d248566e73">
            <p style="margin-bottom:0;">Example Image</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e49 ">
            <p style="margin-bottom:0;">Block</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e55 ">
            <p style="margin-bottom:0;">The Block element groups elements inside of a Step component into a manageable structure.</p>
          </td>

          <td data-label="Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e61 ">
            <p style="margin-bottom:0;">vlcBlock.html</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e67 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_block.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, combine logical groups of elements in an Omniscript Step using a Block element.">Blocks</a>
            </p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e73 ">
            <p>Lightning Block:</p>
            <div><img style="width:100px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_lightning_block.gif" alt="image"></div>
            <p>Newport Block:</p>
            <div><img style="width:100px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_newport_block.gif" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e49 ">
            <p style="margin-bottom:0;">Edit Block</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e55 ">
            <p style="margin-bottom:0;">The Edit Block element groups together inputs to allow users to add, edit, and delete records.</p>
          </td>

          <td data-label="Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e61 ">
            <p>vlcEditBlock.html</p>
            <p>vlcEditBlockCards.html</p>
            <p>vlcEditBlockFS.html (provides an additional "Sum element" property)</p>
            <p>vlcEditBlockInline.html</p>
            <p style="margin-bottom:0;">vlcEditBlockLongCards.html</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e67 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_edit_block.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, create, edit, and delete multiple Salesforce or external records on one page by using an Edit Block. For example, if you're collecting an Account's Contact information, you can add an Edit Block to your Omniscript to enable users to add a record for each Contact.">Use Omniscript Edit Block</a>
            </p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e73 ">
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_configure_an_edit_block.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, Edit Blocks enable a user to add and edit multiple entries in a single array. For example, you can use an Edit Block to list and edit an Account's list of Contacts. Edit Blocks are repeatable blocks by default. You can prefill repeatable blocks with data by using an array format.">Configuring an Edit Block</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e49 ">
            <p style="margin-bottom:0;">Filter Block</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e55 ">
            <p style="margin-bottom:0;">The Filter Block is the container that holds Filters.</p>
          </td>

          <td data-label="Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e61 ">
            <p style="margin-bottom:0;">vlcFilterBlock.html</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e67 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e73 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e49 ">
            <p style="margin-bottom:0;">Input Block</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e55 ">
            <p style="margin-bottom:0;">The Input Block acts as a placeholder for a custom template.</p>
          </td>

          <td data-label="Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e61 ">
            <p style="margin-bottom:0;">vlcInputBlock.html</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e67 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e73 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e49 ">
            <p style="margin-bottom:0;">Radio Group</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e55 ">
            <p style="margin-bottom:0;">The Radio Group element allows users to quickly answer a large volume of multiple choice questions in one step.</p>
          </td>

          <td data-label="Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e61 ">
            <p style="margin-bottom:0;">vlcRadioGroup.html</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e67 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_radio_group.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, Omniscript's Radio Group enables you to create and display questions in a questionnaire format.">Setting up a questionnaire with Radio Group</a>
            </p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e73 ">
            <p>Lightning Radio Group:</p>
            <div><img style="width:100px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_lightning_radio_group.png" alt="image"></div>
            <p>Newport Radio Group:</p>
            <div><img style="width:100px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_newport_radio_group.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e49 ">
            <p style="margin-bottom:0;">Selectable Items</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e55 ">
            <p style="margin-bottom:0;">The Selectable Items component uses an array to populate a list of selectable items.</p>
          </td>

          <td data-label="Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e61 ">
            <p>vlcSelectableItemsV2.html</p>
            <p>vlcAssetList.html</p>
            <p>vlcSmallItemsV2.html</p>
            <p style="margin-bottom:0;">vlcPaymentList.html</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e67 ">
            <p style="margin-bottom:0;">n/a</p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e73 ">
            <p>vlcSelectableItemsV2.html:</p>
            <div><img style="width:100px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/vlcselectableitemv2.png" alt="image"></div>
            <p>vlcAssetList.html:</p>
            <div><img style="width:100px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/vlcassetlist.png" alt="image"></div>
            <p>vlcSmallItemsV2.html:</p>
            <div><img style="width:100px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/vlcsmallitemsv2.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e49 ">
            <p style="margin-bottom:0;">Step</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e55 ">
            <p style="margin-bottom:0;">The Step element divides the Omniscript into different sections.</p>
          </td>

          <td data-label="Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e61 ">
            <p style="margin-bottom:0;">vlcStep.html</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e67 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_steps.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, each Step element in an Omniscript presents a page to the user that prompts for input or displays information. For navigation, all Steps except the first have a Next button, and all except the last have a Previous button.">Steps</a>
            </p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e73 ">
            <p>Lightning Step:</p>
            <div><img style="width:100px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_lightning_step.png" alt="image"></div>
            <p>Newport Step:</p>
            <div><img style="width:100px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_newport_step.png" alt="image"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e49 ">
            <p style="margin-bottom:0;">Type Ahead Block</p>
          </td>

          <td data-label="Element Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e55 ">
            <p style="margin-bottom:0;">The Type Ahead Block displays as a text input field; the field auto completes results based on the user's input.</p>
          </td>

          <td data-label="Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e61 ">
            <p style="margin-bottom:0;">vlcTypeAheadBlock.html</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e67 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_type_ahead_block.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, display a list of results when a user begins typing in an input field by using the Type Ahead Block. When a user selects a record, the Type Ahead Block can retrieve additional information related to the record. For example, a Type Ahead Block can be used with an Omnistudio Data Mapper to list Accounts in the results.">Configure Type Ahead Blocks</a>
            </p>
          </td>

          <td data-label="Example Image" class="slds-cell-wrap" style="vertical-align:top;" headers="d248566e73 ">
            <p>Lightning Type Ahead:</p>
            <div><img style="width:100px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_lightning_type_ahead.gif" alt="image"></div>
            <p>Newport Type Ahead:</p>
            <div><img style="width:100px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_newport_type_ahead.gif" alt="image"></div>
          </td>

        </tr>
      </tbody>
    </table>

- **[Action Block (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_action_block.htm&release=264.0.0&type=5)**  
    For the managed package runtime, run multiple Omniscript Actions asynchronously by grouping them in an Action Block. Actions within the Action Block run in parallel and inherit the Action Block's settings.
- **[Block (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_block.htm&release=264.0.0&type=5)**  
    For the managed package runtime, combine logical groups of elements in an Omniscript Step using a Block element.
- **[Edit Block (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_edit_block.htm&release=264.0.0&type=5)**  
    For the managed package runtime, create, edit, and delete multiple Salesforce or external records on one page by using an Edit Block. For example, if you're collecting an Account's Contact information, you can add an Edit Block to your Omniscript to enable users to add a record for each Contact.
- **[Radio Group (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_radio_group.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Omniscript's Radio Group enables you to create and display questions in a questionnaire format.
- **[Steps (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_steps.htm&release=264.0.0&type=5)**  
    For the managed package runtime, each Step element in an Omniscript presents a page to the user that prompts for input or displays information. For navigation, all Steps except the first have a Next button, and all except the last have a Previous button.
- **[Type Ahead Block (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_type_ahead_block.htm&release=264.0.0&type=5)**  
    For the managed package runtime, display a list of results when a user begins typing in an input field by using the Type Ahead Block. When a user selects a record, the Type Ahead Block can retrieve additional information related to the record. For example, a Type Ahead Block can be used with an Omnistudio Data Mapper to list Accounts in the results.