---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e11ac552bd396d4e2db7d7085ba0afbc209594ea9eac97cfafbeb443a1c0bf0
title: Set Up Data Alerts for Email Metrics (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_email_metric_data_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_email_metric_data_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e1c09b34a2742b094af0008793e61c6c7374c956be08405b544914e227e20e4
description: Create a Data Alert to receive an email notification when an email metric meets the condition that you define.
products:
  - Marketing
release: "264"
---
# Set Up Data Alerts for Email Metrics (Beta)

Create a Data Alert to receive an email notification when an email metric meets the condition that you define.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note Data Alerts for Email Metrics is a pilot or beta service that is subject to the [Beta Services Terms](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30794e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30794e54 ">To set up alerts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30794e54 ">
              <p>Marketing Cloud Admin</p>
              <p>OR </p>
              <p style="margin-bottom:0;">Marketing Cloud Manager permission set
              </p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Marketing Cloud app, go to **Marketing Analytics**, and then select **Campaign Deliverability**.
2. Open the metric's actions menu, and then select **Manage Alerts**.
3. Create an alert for a period-over-period change or an unusual change.
4. For a period-over-period alert, select **Percentage** or **Amount**, and then enter the change that triggers the alert.
5. Select how often the alert evaluates the metric.
6. Select **Save**.

The alert appears in the metric's alert list. When its condition occurs, you receive an email or in-app notification.

Data Alert conditions are separate from the fixed Sender Rating severity thresholds. For those values, see [Sender Rating Thresholds](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_thresholds.htm&release=264.0.0&type=5 "Use these thresholds to interpret Sender Rating states and the deliverability and engagement conditions that appear in Recommended Actions.").

#### See Also

- [_Salesforce Help:_ Monitor Email Deliverability](https://help.salesforce.com/s/articleView?id=mktg.mktg_monitor_email_deliverability.htm&language=en_US)
- [_Salesforce Help:_ Sender Rating Thresholds](https://help.salesforce.com/s/articleView?id=mktg.mktg_sender_rating_thresholds.htm&language=en_US)