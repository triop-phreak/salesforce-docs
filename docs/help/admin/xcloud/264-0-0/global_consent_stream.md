---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e59af6c3e3394637b981772640394467b6e8a3ef14b83d6b75c607df9208d8ea
title: Stream Consent Data to Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_consent_stream.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_consent_stream.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f653934c9fe3531c473d6c6f70d2a3a79d626e59544abdd81c7252e3da582f1d
description: Stream consent records from Global Consent Manager to Data 360 to sync customer preferences.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Stream Consent Data to Data 360

Stream consent records from Global Consent Manager to Data 360 to sync customer preferences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d25937e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25937e66 ">To stream consent data to Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25937e66 ">Manage Global Consent</td>

          </tr>
        </tbody>
      </table>

1. From Setup, under **Global Consent Manager**, select **Data 360 Stream Settings**.
2. In the **Activation** section, turn on **Data 360 Stream**.

Global Consent Manager sends consent records to Data 360 as Data Lake Objects (DLOs) grouped by Global Consent Definition.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)

Note To re-send all consent records to Data 360 from the beginning, click **Restart Stream From Beginning**.

To use the consent data in Data 360, map the DLOs to your target objects using the standard Data 360 data mapping process.