---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 081f4ac6e5179b692cc9839d75a2f5539eb64264684cdb65e6509dd9411f11bf
title: Add Session Variables to a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_session_variables_to_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_session_variables_to_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0f37ff9d05dbfc0213b8ec883fb4929507548fed9de6dbe19e52ea9a8387fe4
description: For the managed package runtime, set attributes available from a component, or store values from data sources or external systems to access globally on a Flexcard. For example, set an API key or track pagination. Use the merge field {Session.var} to parse the value.
products:
  - Omnistudio
release: "264"
---
# Add Session Variables to a Flexcard (Managed Package)

For the managed package runtime, set attributes available from a component, or store values from data sources or external systems to access globally on a Flexcard. For example, set an API key or track pagination. Use the merge field {Session.var} to parse the value.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

This table lists the elements that support Session Variables:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d280129e53">
              <p style="margin-bottom:0;">Element</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d280129e59">
              <p style="margin-bottom:0;">Supported Input Fields</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d280129e53 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_add_an_action_to_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, add up to six actions to a Flexcard to launch or update an Omniscript, navigate to a web page or application, display a flyout, fire an event, or update data field values. For example, add an action on an account Flexcard that when clicked, displays the contact information for the account.">Action (any)</a>
              </p>
            </td>

            <td data-label="Supported Input Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d280129e59 ">
              <p style="margin-bottom:0;">Label</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d280129e53 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_trigger_a_custom_event_from_an_action_on_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, notify a Flexcard of an event occurring from an action on an element. Then execute an action based on the event. Custom Events are used to communicate between a child to its parent, whether it's between a child Flexcard and its parent, or between an element and the Flexcard it's on.">Custom Event Action</a>
              </p>
            </td>

            <td data-label="Supported Input Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d280129e59 ">
              <p style="margin-bottom:0;">Beginning Summer '21: Input Parameter &gt; Value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d280129e53 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_field_to_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, display data fields returned from a data source on a Flexcard. For example, display Policy information for an Account.">Field</a>
              </p>
            </td>

            <td data-label="Supported Input Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d280129e59 ">
              <p style="margin-bottom:0;">Label, Placeholder, and Output</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d280129e53 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_text_element_to_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, combine plain text and merge fields inside a rich text editor with the Text element in the Flexcard Designer. Enter a merge field, such as data fields, or context variables, such as session variables.">Text</a>
              </p>
            </td>

            <td data-label="Supported Input Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d280129e59 ">
              <p style="margin-bottom:0;">Inside the rich text editor</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Flexcard Designer, click **Setup** to open the Setup panel.
2. Click **\+ Add New** next to **Session Variables**.
3. Enter a **Key**, such as APIkey.
4. Enter a **Value**, such as 123456dk489384A1sdjsk.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important
    
    You can’t use datasource values as session variables.
5. Apply the session variable as a merge field to an element field. For example, enter {Session.APIkey} to a REST data source **Endpoint** URL.