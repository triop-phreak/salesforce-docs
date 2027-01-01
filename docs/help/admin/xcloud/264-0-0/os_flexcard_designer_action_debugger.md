---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f5834e3d040645086e1da75d37a7eaaacb650e9c17389e509b4ff847d7e81c8
title: Flexcard Designer Action Debugger (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_flexcard_designer_action_debugger.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_flexcard_designer_action_debugger.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 571d0cb1876b677543f720f65e3712c7129443424abfebf2724fb873eb4a3c70
description: For the managed package runtime, debug your Flexcard's client and server-side actions and events with the Action Debugger in the Flexcard Designer's Preview tab. View requests and responses to see when and where errors occur to determine how to fix them.
products:
  - Omnistudio
release: "264"
---
# Flexcard Designer Action Debugger (Managed Package)

For the managed package runtime, debug your Flexcard's client and server-side actions and events with the Action Debugger in the Flexcard Designer's Preview tab. View requests and responses to see when and where errors occur to determine how to fix them.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215723e44">
            <p style="margin-bottom:0;">Required Versions</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d215723e44 ">
            <p style="margin-bottom:0;">Available beginning Summer '21.</p>
          </td>

        </tr>
      </tbody>
    </table>

![FlexCard ­Debug ­Panel ­Action ­Debugger](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcard_debug_panel_action_debugger.png)

View the configuration, status, and responses of parent and child data sources. View data source type and relevant settings, such as delay time from the **config** property. See if the data source successfully returns data in the **status** field. View the returned data in the **response** field.

View the response of each action or event executed on your Flexcard. For example, let's say your Flexcard has a pubsub event that passes data with the fired event. An event listener on the same Flexcard updates a data field with the value passed to it from the pubsub event. Clicking the Pubsub Event action link on your Flexcard in Preview, displays both the Pubsub Event action and the Set Values action logs in the Action Debugger.

Action logs display data relevant to the action type. For example, a Pubsub Event action log displays **channel**, **event**, and **inputMap**. A Set Values action log displays **fields** and **response**.

- **[Debug Flexcard Action and Event Requests and Responses (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_debug_flexcard_action_and_event_requests_and_responses.htm&release=264.0.0&type=5)**  
    For the managed package runtime, view your Flexcard's action and event requests and responses from the Action Debugger in the Flexcard Designer's Preview tab. Click an actionable item to display its debug log and associated events. Debug before publishing your Flexcard to a Salesforce page or third-party application.