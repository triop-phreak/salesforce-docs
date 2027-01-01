---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9149b1901b69aa7bc5d0983f96775c4ca20f08c060c32b041c08c1a92a4de842
title: Debug Flexcard Action and Event Requests and Responses (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_debug_flexcard_action_and_event_requests_and_responses.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_debug_flexcard_action_and_event_requests_and_responses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fee33d8f5141cdc7f9ce35fca833f2a19bee316963d1f02d1d94dd6b7773c893
description: For the managed package runtime, view your Flexcard's action and event requests and responses from the Action Debugger in the Flexcard Designer's Preview tab. Click an actionable item to display its debug log and associated events. Debug before publishing your Flexcard to a Salesforce page or third-party application.
products:
  - Omnistudio
release: "264"
---
# Debug Flexcard Action and Event Requests and Responses (Managed Package)

For the managed package runtime, view your Flexcard's action and event requests and responses from the Action Debugger in the Flexcard Designer's Preview tab. Click an actionable item to display its debug log and associated events. Debug before publishing your Flexcard to a Salesforce page or third-party application.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d293662e46">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d293662e46 ">
              <p style="margin-bottom:0;">Available beginning Summer '21.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Flexcard Designer, click Preview.
2. Click the **Action Debugger** tab.
3. Click the arrow next to a **Datasource** to view its log.
4. Click the arrow next to an action or event label to view its log.
5. (Optional) To search for a specific event or action, enter a keyword in the Search input field.
6. (Optional) To copy a log, such as the **config** in **Datasource** or the **inputMap** in a Pubsub Event action, click the clipboard icon next to the name of the property.
7. (Optional) To clear all logs, click **Clear Logs**.