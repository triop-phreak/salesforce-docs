---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a21ee0acd2eef6f273816ceb99282463faa934e88f155354692c97294817ffff
title: Redact Sensitive Data from Call Recordings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_redact_sensitive_data_from_call_recordings.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_redact_sensitive_data_from_call_recordings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: decd65daf4c2a78f3907871185022a06669d0d42d2b060dfadfb9f99ccf67b20
description: Protect customer privacy and maintain regulatory compliance by automatically masking sensitive data in audio call recordings.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Redact Sensitive Data from Call Recordings

Protect customer privacy and maintain regulatory compliance by automatically masking sensitive data in audio call recordings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This article applies to: Salesforce Voice (Native Telephony)</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48693e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48693e54 ">To redact call recordings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48693e54 ">Agentforce Contact Center Supervisor (Salesforce Voice) permission set OR Agentforce Contact Center Rep (Salesforce Voice) permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note This feature is applicable only to recordings of service rep calls or service rep segment of calls. Agentforce voice recordings are currently not supported for redaction.

From Setup, enter Call Recording in the Quick Find box, then select and turn on **Call Recording and Transcription** and **Redact sensitive data from call recordings**.

The audio redaction mechanism, which uses regex patterns, supports calls lasting up to 30 minutes only. For calls exceeding 30 minutes, PII doesn't redact the entire recording.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note The redaction feature uses machine learning to identify and remove sensitive data from call recordings based on your configured Sensitive Data rules. Automated redaction may occasionally miss sensitive information. Review the results to ensure all sensitive data is properly redacted.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note Ensure that your transcription model is set to Low-latency speech model for accuracy of redaction.