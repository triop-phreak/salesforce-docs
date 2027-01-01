---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc5d3337ecc41739517a4d89a91ae83eec5e3546cbc9c10bf6e531c97f381dee
title: Create a Platform Event-Triggered Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_build_a_flow_in_customer_data_platform.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_build_a_flow_in_customer_data_platform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e017674ba9d4f22c84d719d93f35fb89d7e6f769db4c0704cb84b2c0b5c0301
description: Automate your business process and launch a flow internally when a data record changes. A flow collects data and performs actions in Salesforce or an external system.
products:
  - Data 360
release: "264"
---
# Create a Platform Event-Triggered Flow

Automate your business process and launch a flow internally when a data record changes. A flow collects data and performs actions in Salesforce or an external system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

1. From **Setup**, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select **Start From Scratch**, then click **Platform Event - Triggered Flow**, and then click **Create**.
    
    A platform event-triggered flow runs when an event message is received.
4. For the platform event, select **Data Object Data Change Event**.
5. Click **Add Element**, and then click **Create Records**.
6. Enter the label, API name, and description for your record.
7. For How to set record field values, select **Manually**
8. From the Object dropdown, select your custom object.
9. Set the field values for your custom object.
10. To prevent duplicate records, turn on Check for Matching Records.
11. Add conditions and specify what happens when matching records are found.
12. Click **Save**.
13. Enter the flow label and flow API name.
14. Click **Save**.

Click **Activate** to activate the flow after building it.

#### See Also

- [_Salesforce Help_: Build a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&type=5&language=en_US)
- [_Salesforce Help_: Data Actions in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_actions_cdp.htm&release=264.0.0&type=5 "Monitor data changes in data model objects and calculated insight objects in Data 360, and send the change data events to the Salesforce Platform Event, Marketing Cloud Engagement, Webhook, or Amazon Kinesis targets.")
- [_Salesforce Help_: Data Action Targets in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_action_target_in_customer_data_platform.htm&release=264.0.0&type=5 "The result of a data action is triggered in a data action target. The target receives the data action in near real time. You can send a data action to a target to drive event-based orchestration.")
- [_Salesforce Help_: Flow Types](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_type.htm&type=5&language=en_US)
- [_Trailhead_: Build Flows with Flow Builder](https://trailhead.salesforce.com/content/learn/trails/build-flows-with-flow-builder)