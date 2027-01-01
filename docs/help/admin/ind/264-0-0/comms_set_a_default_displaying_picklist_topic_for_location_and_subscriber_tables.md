---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e743b500eaff133fd79865a2278406348dfd2621615ad3c6ac165aef95b8c31
title: Set a Default Displaying Picklist Topic for Location and Subscriber Tables (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_a_default_displaying_picklist_topic_for_location_and_subscriber_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_a_default_displaying_picklist_topic_for_location_and_subscriber_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 996b996962b9f1bb7fa1cdd3c5a892cbca06e585f1e0a41fb80be55ac1fa8b51
description: Define which custom topic appears by default in the Displaying picklist for Location and Subscriber tables in Enterprise Sales Management.
products:
  - Communications
release: "264"
---
# Set a Default Displaying Picklist Topic for Location and Subscriber Tables (Managed Package)

Define which custom topic appears by default in the Displaying picklist for Location and Subscriber tables in Enterprise Sales Management.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91129e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91129e81 ">To add topics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91129e81 ">Communications Cloud Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integration Procedures, and then select **Integration Procedures**.
2. Open the active version of the relevant integration procedure (for example, ESM\_CustomViewSetup or ESM\_CustomViewSetupForOrder) that you want to modify for setting the default.
3. Go to the field mapping step where the default topic is configured.
    - For Classic journey: Go to the CustomQMFieldMapper step.
    - For Guided journey: Go to the GuidedCustomQMFieldMapper step.
4. Find the `MemberDefaultTopic` node within this step's configuration.
5. Set the value for the `Location` key or the `Subscriber` key to your preferred default topic label.
    
    Example: setting default topics for the Location and Subscriber tables.
    
    ```json
    
          "MemberDefaultTopic": {
          "Subscriber": "All", // Default topic for Subscriber table
          "Location": "Another Topic" // Default topic for Location table
          }
    ```
6. Save and activate the integration procedure.