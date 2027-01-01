---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f889d7681c33bd1a95ad5c4c6058367ddd8aec6cbaac8ec67a10446f96cbdd6
title: Activate the Partner Event Source in Amazon EventBridge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ev_relay_activate_eventbridge_bus.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ev_relay_activate_eventbridge_bus.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdc52c8f8ab671003553a773ee824cee3589a56cfc41e11803116abafc167e8a
description: Salesforce creates a partner event source in Amazon EventBridge in pending status after you create an event relay. Associate the event bus with the partner event source in EventBridge so that the event source is ready to receive events from Salesforce.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Activate the Partner Event Source in Amazon EventBridge

Salesforce creates a partner event source in Amazon EventBridge in pending status after you create an event relay. Associate the event bus with the partner event source in EventBridge so that the event source is ready to receive events from Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20427e38">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20427e38 ">To create an event relay:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20427e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Get the partner event source name from the event relay. In the Event Relays page, click the event relay. Copy the Partner Event Source Name field value.
    
    There can be a small delay before this field value is displayed after you create the event relay. Refresh the page until you get the partner event source name.
    
    ![The partner event source field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/ev-relay-pe-source-annotated.png)
2. Log in to the AWS console. Navigate to [https://aws.amazon.com](https://aws.amazon.com) and sign in using your AWS account credentials.
3. In the search box, enter Amazon EventBridge, and then from Services, select **Amazon EventBridge**.
4. In Amazon Eventbridge, under Integration, select **Partner event sources**.
5. In the search box, enter the name of your event source, the Partner Event Source Name field value that you copied earlier.
6. Select your event source, and click **Associate with event bus**.
7. Click **Associate**. The status of the event source changes to Active.
    
    ![Activate the event bus in Amazon EventBridge](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/ev-relay-active-pending-prod.png)