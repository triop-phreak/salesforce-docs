---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e49359b8c41a0cca53d6a2f5539cca6b641a79c793c12df63463a98c66baad23
title: Enable Consent Event Publishing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_consent_event_publishing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_consent_event_publishing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 870b1edd28f624243591cf0d4628e05ab84af3939e1c872ff216d212d93f531c
description: Publish a Global Consent platform event each time a consent record changes so your automations and integrations receive updates in real time.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Enable Consent Event Publishing

Publish a Global Consent platform event each time a consent record changes so your automations and integrations receive updates in real time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d21096e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21096e66 ">To enable Consent Event Publishing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21096e66 ">Manage Global Consent</td>

          </tr>
        </tbody>
      </table>

When Consent Event Publishing is on, Global Consent Manager publishes one `GlblConsentEvent` platform event for each committed consent record change. If publishing fails, Global Consent Manager logs the error without failing the underlying consent write. Use this event to trigger real-time automations and integrations in downstream systems.

1. From Setup, enter Consent Event Publishing in the Quick Find box, and then select **Consent Event Publishing**.
2. In the **Event Publishing** section, turn on **Consent Event Publishing**.
3. Subscribe to the channel `/event/GlblConsentEvent`. For more information, see [Subscribing to Platform Events](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe.html).

![Example channel /event/GlblConsentEvent](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_example.png)

Example channel /event/GlblConsentEvent

This example shows a GlblConsentEvent payload for a single consent entry.

```json
{
  "Guid": "20260422190000_aaaaaaaaaaaaaaaa",
  "Tenant": "00DXXXXXXXXXXX",
  "DataSubjectKey": "PubEventSubj1",
  "GlobalConsentKey": "0PKDn000019REQbIAO|Marketing|pub1@example.com",
  "ConsentStatus": "OptIn",
  "Brand": "Salesforce",
  "ConsentPurpose": "Marketing",
  "DataSubjectRecord": "0PKDn000019REQbIAO",
  "ConsentGiver": "alice",
  "ConsentGiverRecord": "003Xb00002bRezBAAO",
  "ConsentMethod": "Explicit",
  "ContactPointValue": "pub1@example.com",
  "ContactPointSourceRecord": "SourceRecordPubEventSubj1",
  "ContactPointType": "ContactPointEmail",
  "EngagementChannel": "Email",
  "DataUsePurpose": "Marketing",
  "ResidencyCountry": "USA",
  "ResidencyStateProvince": "California"
}
```