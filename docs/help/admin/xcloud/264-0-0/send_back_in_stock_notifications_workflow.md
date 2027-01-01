---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bc93d0474cec05903df991926b9d3edb991877d705964b338c4d0ddc934485a
title: Back-in-Stock Notification Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/send_back_in_stock_notifications_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.send_back_in_stock_notifications_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 109b01197f4b3705e0e275bb978bb586236f76a907645765ee7144bdf4b97ec9
description: Learn how data flows through the configurations when you send back-in-stock notifications.
products:
  - Cross Cloud
release: "264"
---
# Back-in-Stock Notification Workflow

Learn how data flows through the configurations when you send back-in-stock notifications.

This diagram illustrates the workflow for sending back-in stock-notifications.

![Workflow Image for Creating a Custom Preference Center](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-z_solutionkits-264-0-0-production-enus/bedfc161-49b3-41eb-b9a2-38aef3b21c6a/z_solutionkits/images/send_back_in_stock_notifications_workflow.png)

- On the product detail page of an out-of-stock product, the customer provides their email address to request a back-in-stock notification. (1)
- B2C Commerce captures the form submission. (2)
- B2C Commerce makes a REST API call to Service Cloud containing the notification request. (3)
- Service Cloud uses matching rules to find an existing contact or create a contact. (4)
- Service Cloud creates a record in a back-in-stock custom object. The record includes the contact and the product SKU from the notification request with a Requested status. (5)
- Marketing Cloud Connect synchronizes the back-in-stock object with Marketing Cloud Engagement. (6)
- Engagement populates the synchronized data extensions. (7)
- As part of the regular store operations processes, B2C Commerce receives updated inventory. (8)
- A job runs in B2C Commerce to create a catalog feed for Engagement with current inventory availability status and upload the feed to Marketing Cloud Engagement SFTP. (9)
- Engagement imports the catalog feed. (10)
- Engagement checks the catalog feed for available inventory on products with back-in-stock notification requests. Matches are added to a journey. (11)
- Engagement sends a notification message to the customer. (12)
- The customer receives the notification message. (13)
- Engagement sends a Salesforce Update Object activity to Service Cloud using MC Connect. (14)
- The status of the Back in Stock record in Service Cloud updates to sent. You can send further updates for open and click. (15)

## Data Flow

![Send Back in Stock Notifications Flow of Data Image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-z_solutionkits-264-0-0-production-enus/bedfc161-49b3-41eb-b9a2-38aef3b21c6a/z_solutionkits/images/send_back_in_stock_notifications_flow_of_data.png)

Data flows from the Commerce site to Engagement in two streams. The information from the two streams identifies the target audience and sends emails to customers when items are back in stock.

- Service Cloud receives the notification request created by the customer and sends it to Engagement via MC Connect.
- The stock inventory feed communicates with the Engagement SFTP and uploads to a data extension.

## Related Content

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:7.6923076923076925%">
          <col style="width:92.3076923076923%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:40px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-z_solutionkits-264-0-0-production-enus/bedfc161-49b3-41eb-b9a2-38aef3b21c6a/resources-global/_corporate/images/next_icon.png" alt="Icon of an arrow that points right."></span>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Take the next steps in this implementation.</p>
              <ul>
                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.send_back_in_stock_notifications_design_considerations.htm&amp;release=264.0.0&amp;type=5" title="Keep these design considerations in mind when you send back-in-stock notifications.">Back-in-Stock Design Considerations</a>
                </li>

                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.send_back_in_stock_notifications_integration_reference_implementation.htm&amp;release=264.0.0&amp;type=5" title="Integration reference implementations are developer enablement frameworks that accelerate cross-cloud integration by providing code, configuration, and implementation patterns.">Integration Reference Implementations for Back-in-Stock Notifications</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>