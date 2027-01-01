---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: febc7466933cdc305686e4653312bba0955e9f1fbd4a0b3a98369500d4f9fe5b
title: Encrypt Event Bus Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_eventbus_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_eventbus_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53659645be6982786f5f3c2d4bcbfe70d1e23db95e5ea4548a73a27425279166
description: To enable encryption of change data capture or platform event messages at rest, generate an event bus tenant secret and then enable encryption.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Encrypt Event Bus Data

To enable encryption of change data capture or platform event messages at rest, generate an event bus tenant secret and then enable encryption.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>Editions. Requires purchasing either Salesforce Shield or the Platform Encryption add-on.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic and Lightning Experience.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16095e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16095e49 ">To view setup:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16095e49 ">View Setup and Configuration</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16095e49 ">To manage key material:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16095e49 ">Manage Encryption Keys</td>
          </tr>
        </tbody>
      </table>

These steps enable encryption for change data capture and platform events.

1. From Setup, in the Quick Find box, enter Platform Encryption, and then select **Key Management**.
2. In the Key Management Table, select **Event Bus**.
3. Click **Generate Tenant Secret**, or to upload a customer-supplied tenant secret, click **Bring Your Own Key**, and upload your key.
4. From Setup, in the Quick Find box, enter Encryption Settings, and then select **Encryption Settings**.
5. In the Encryption Policy section, turn on **Encrypt Change Data Capture Events and Platform Events**.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_warning.png)

Warning If you don’t enable Shield Platform Encryption for change data capture events and platform events, events are stored in clear text in the event bus.

#### See Also

- [Learn About Encrypting Event Bus Data](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_event_bus_about.htm&release=264.0.0&type=5 "Protect event messages and Change Data Capture (CDC) events at rest with Shield Platform Encryption. The event bus stores event and CDC data in temporary files as it flows through integrations and real-time processes. Turning on Event Bus Data encryption makes sure that event bus data in these temporary storage locations is fully encrypted.")
- [_Change Data Capture Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm)
- [_Platform Events Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm)