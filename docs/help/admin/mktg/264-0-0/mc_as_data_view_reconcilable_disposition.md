---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 287a1ebf8211b1297eaf1c2898508113dcac1d14d7ef189e44e8b84eda02f3a8
title: "Data View: Reconcilable Disposition"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_data_view_reconcilable_disposition.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_view_reconcilable_disposition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d297511a91d8feb1aa988dc02b411ef19261032393ba7eee78bddc8902505dae
description: To view reconciliation disposition data for emails sent from your account, query the _ReconcilableDispositionView data view in Automation Studio. Data is retained for seven days.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Data View: Reconcilable Disposition

To view reconciliation disposition data for emails sent from your account, query the \_ReconcilableDispositionView data view in Automation Studio. Data is retained for seven days.

## Columns

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d32968e47"> Name</th>
          <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d32968e50">Description</th>
          <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d32968e53">Data Type</th>
          <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d32968e56">Data Extension Data Type</th>
          <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d32968e59">Nullable</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Name" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e47 ">JobId</td>

          <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e50 ">Unique identifier for the job.</td>

          <td data-label="Data Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e53 ">NVARCHAR(100)</td>

          <td data-label="Data Extension Data Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e56 ">Text</td>

          <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e59 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Name" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e47 ">Channel</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e50 ">
            <p dir="ltr">Channel Identifier </p><a name="mc_as_data_view_reconcilable_disposition__ul_bpw_xmf_yhc"><!-- --></a>
            <ul id="mc_as_data_view_reconcilable_disposition__ul_bpw_xmf_yhc">
              <li>0 - Email</li>

              <li>1 - SMS</li>

              <li>3 - Omni</li>

              <li>4 - Push</li>

            </ul>
          </td>

          <td data-label="Data Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e53 ">BYTE</td>

          <td data-label="Data Extension Data Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e56 ">Number</td>

          <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e59 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Name" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e47 ">Disposition</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e50 ">
            <p dir="ltr">Disposition status for the subscriber.</p><a name="mc_as_data_view_reconcilable_disposition__ul_ebv_zmf_yhc"><!-- --></a>
            <ul id="mc_as_data_view_reconcilable_disposition__ul_ebv_zmf_yhc">
              <li>1 - Sent. Indicates that Marketing Cloud Engagement successfully handed the message off
                to the mail servers. It doesn't indicate inbox delivery or email address validation. </li>

              <li>2 - NotSent. Indicates that the message failed to hand off to the delivery system. This
                status applies to messages that expired in the queue or encountered an internal system
                failure.</li>

            </ul>
          </td>

          <td data-label="Data Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e53 ">BYTE</td>

          <td data-label="Data Extension Data Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e56 ">Number</td>

          <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e59 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Name" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e47 ">MessageKey</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e50 ">
            <p style="margin-bottom:0;" dir="ltr">Message key used to reconcile message disposition from Marketing Cloud
              Engagement with external systems.</p>
          </td>

          <td data-label="Data Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e53 ">NVARCHAR(100)</td>

          <td data-label="Data Extension Data Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e56 ">Text</td>

          <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e59 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Name" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e47 ">SubscriberKey</td>

          <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e50 ">
            <p style="margin-bottom:0;">Key that uniquely identifies the recipient within the MID.</p>
          </td>

          <td data-label="Data Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e53 ">NVARCHAR(100)</td>

          <td data-label="Data Extension Data Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e56 ">Text</td>

          <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e59 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Name" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e47 ">SubscriberId</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e50 ">
            <p style="margin-bottom:0;" dir="ltr">Unique subscriber ID for the recipient. This value can be NULL if the intended
              subscriber was invalid.</p>
          </td>

          <td data-label="Data Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e53 ">BIGINT</td>

          <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e56 ">
            <p style="margin-bottom:0;" dir="ltr">Number</p>
          </td>

          <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e59 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Name" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e47 ">ErrorCodeId</td>

          <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e50 ">Error code ID returned when the message wasn’t sent to the
            subscriber.</td>

          <td data-label="Data Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e53 ">INT</td>

          <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e56 ">&nbsp;</td>

          <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e59 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Name" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e47 ">ExpirationTime</td>

          <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e50 ">Timestamp when the message is considered expired by the system.</td>

          <td data-label="Data Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e53 ">DATETIME</td>

          <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e56 ">&nbsp;</td>

          <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e59 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Name" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e47 ">ErrorName</td>

          <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e50 ">The name of the error returned when the message wasn’t sent to the
            subscriber.</td>

          <td data-label="Data Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e53 ">NVARCHAR(256)</td>

          <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e56 ">&nbsp;</td>

          <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e59 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Name" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e47 ">StartTime</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e50 ">
            <p dir="ltr">Timestamp when processing of the message began.</p>
            <p dir="ltr">For data extension-based sends, this value represents when the job was
              originally scheduled to start.</p>
            <p style="margin-bottom:0;" dir="ltr">For LLTS-based sends, this value represents when the API received the
              message.</p>
          </td>

          <td data-label="Data Type" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e53 ">DATETIME</td>

          <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e56 ">&nbsp;</td>

          <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d32968e59 ">&nbsp;</td>

        </tr>
      </tbody>
    </table>