---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e732d56e1463f60e07ac89d9a873ab16c7bb92ea3d01f3db139b2b5dcd26701b
title: Pass Concatenated Strings As Values in Flexcards (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_pass_concatenated_strings_as_values_in_flexcards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_pass_concatenated_strings_as_values_in_flexcards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e87dc265382788d7e4351819b26c194c7ad066c145c95234484aaaeaeb85b7c4
description: For the managed package runtime, pass concatenated strings as the value for supported Flexcard element properties. For example, pass a breadcrumbs path like {Parent.parentPath}>{Parent.type}>{Name} in the Value property of an Attribute of a child Flexcard.
products:
  - Omnistudio
release: "264"
---
# Pass Concatenated Strings As Values in Flexcards (Managed Package)

For the managed package runtime, pass concatenated strings as the value for supported Flexcard element properties. For example, pass a breadcrumbs path like {Parent.parentPath}>{Parent.type}>{Name} in the **Value** property of an **Attribute** of a child Flexcard.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d347584e54">
            <p style="margin-bottom:0;">Required Versions</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d347584e54 ">
            <p style="margin-bottom:0;">Available beginning Summer '21.</p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d347584e86">
            <p style="margin-bottom:0;">Flexcard Elements</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d347584e92">
            <p style="margin-bottom:0;">Supported Properties</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Flexcard Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d347584e86 ">
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_embed_flexcard_inside_another_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, embed a reusable Flexcard as a child inside another Flexcard. The child Flexcard can have its own data source. Or, the parent can override the child's data source with its own data source. The parent can also pass specific data to the child, such as its recordId to use as the child's contextId.">Flexcard (child Flexcard)</a>, <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_embed_a_custom_lwc_inside_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, embed a custom LWC, a child Flexcard, or an Omniscript in a Flexcard, and add custom styling and functionality. For example, if you have a carousel component, you can embed it in a Flexcard and then configure its attributes.">Custom LWC</a>, <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_launch_a_flyout_from_an_action_on_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, create a flyout to display additional information when a user clicks an action on a Flexcard. For example, a Flexcard that displays Account information can display the Primary Contact's name and email address in a flyout.">Flyout Action</a></p>
          </td>

          <td data-label="Supported Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d347584e92 ">
            <p style="margin-bottom:0;">Attributes &gt; Value</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flexcard Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d347584e86 ">
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_add_an_action_to_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, add up to six actions to a Flexcard to launch or update an Omniscript, navigate to a web page or application, display a flyout, fire an event, or update data field values. For example, add an action on an account Flexcard that when clicked, displays the contact information for the account.">Action</a>, <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_menu_to_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, create a menu from a list of actions on a Flexcard. Style the menu button, and each action in the menu's dropdown. Add any action type available in the Flexcard Designer.">Menu</a>, <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_group_elements_inside_a_block_on_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, combine logical groups of elements inside a collapsible container with the Block element on a Flexcard. For example, group an Account's basic information together, and separately, group the account's Contact information together.">Block</a> (when <strong class="uicontrol">Collapsible</strong>
              is enabled)</p>
          </td>

          <td data-label="Supported Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d347584e92 ">
            <p style="margin-bottom:0;">Label</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flexcard Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d347584e86 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_actions_reference.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, select from multiple ways to execute an action from a Flexcard. Create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.">Action &gt; Action Type &gt; Card</a>
            </p>
          </td>

          <td data-label="Supported Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d347584e92 ">
            <p style="margin-bottom:0;">Set Values &gt; Value</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flexcard Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d347584e86 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_actions_reference.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, select from multiple ways to execute an action from a Flexcard. Create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.">Action &gt; Action Type &gt; Event</a>
            </p>
          </td>

          <td data-label="Supported Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d347584e92 ">
            <p style="margin-bottom:0;">Input Parameters &gt; Value</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flexcard Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d347584e86 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_field_to_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, display data fields returned from a data source on a Flexcard. For example, display Policy information for an Account.">Field</a>
            </p>
          </td>

          <td data-label="Supported Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d347584e92 ">
            <p style="margin-bottom:0;">Label, Output</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flexcard Elements" class="slds-cell-wrap" style="vertical-align:top;" headers="d347584e86 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_add_an_image_to_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, add an image to a Flexcard in the Flexcard Designer. With the Image element, upload an image from your computer, use an image from a Salesforce library, enter a URL, or use a merge field from a data source. Link the image to an action, add classes, and adjust the size of the image relative to the canvas size.">Image</a>
            </p>
          </td>

          <td data-label="Supported Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d347584e92 ">
            <p style="margin-bottom:0;">Title</p>
          </td>

        </tr>
      </tbody>
    </table>