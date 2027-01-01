---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a9a481fc2abb69b9b739f55ee49c9290d241e0e2c99f141fae99048dc4e38c6
title: Notifications for Account Forecast Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/af_notify_operations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.af_notify_operations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59dd14c88e6a4d1a4e8f3cdb8b52b3e3fdb0017d7b0d18849585d80b95282bfe
description: When forecast operations, like forecast generation, complete or fail, admins and account managers are notified via in-app notifications, email, or both.
products:
  - Manufacturing
release: "264"
---
# Notifications for Account Forecast Operations

When forecast operations, like forecast generation, complete or fail, admins and account managers are notified via in-app notifications, email, or both.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Based on the notification, the user can get details around the status of the process, and then rerun the process or contact their admin. If there’s a failure, email notifications that admins receive also include suggested next actions. Here are details about the operations that trigger notifications.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40321e74">Forecast Operation</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40321e77">When Are Notifications Sent?</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40321e80">Failure Details</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40321e83">Next Steps</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Forecast Operation" class="slds-cell-wrap" style="vertical-align:top;" headers="d40321e74 ">Generate Account Forecasts</td>

          <td data-label="When Are Notifications Sent?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40321e77 ">When an account’s forecast is created for the first time through an asynchronous
            job.</td>

          <td data-label="Failure Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d40321e80 ">
            <p>The generation process can fail completely or with partially generated periods. Here
              are some possible reasons for failure.</p>
            <ul>
              <li>Errors in database triggers or custom validations are encountered.</li>
              <li>You exceed the data limits for account forecast generation.</li>
              <li>The status of the Account Forecast record isn’t set to Active.</li>
              <li>An End Date is specified for the Account Forecast record.</li>
              <li>An active Account Forecast record exists for the account.</li>
            </ul>
          </td>

          <td data-label="Next Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d40321e83 ">The admin can generate forecasts for the failed accounts again or ensure that there are
            no custom validations or triggers in place that prevent the completion of the process. If the
            process failed due to data limits, request additional capacity, or delete records as
            required.</td>

        </tr>
        <tr class="">
          <td data-label="Forecast Operation" class="slds-cell-wrap" style="vertical-align:top;" headers="d40321e74 ">Recalculate Account Forecasts</td>

          <td data-label="When Are Notifications Sent?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40321e77 ">When the recalculation process is triggered for all accounts in the org by the admin,
            or for each account by the account manager. </td>

          <td data-label="Failure Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d40321e80 ">
            <p>The recalculation process can fail completely or with partially created records. Here
              are some possible reasons for failure.</p>
            <ul>
              <li>Errors in database triggers or custom validations are encountered.</li>
              <li>You exceed the data limits for Account Product Period Forecast records.</li>
              <li>You exceed the data limits for Number of Account Forecast Recalculations.</li>
            </ul>
          </td>

          <td data-label="Next Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d40321e83 ">The admin can recalculate all forecasts again, or ensure that there are no custom
            validations or triggers in place that prevent the completion of the process. If the process
            failed due to data limits, request additional capacity, or delete records as required. The
            account manager can also recalculate forecasts for their own accounts.</td>

        </tr>
        <tr class="">
          <td data-label="Forecast Operation" class="slds-cell-wrap" style="vertical-align:top;" headers="d40321e74 ">Rollover Account Forecasts</td>

          <td data-label="When Are Notifications Sent?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40321e77 ">At the start of each period. Keep in mind that when the first period expires, a new
            period is added to the forecast display. </td>

          <td data-label="Failure Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d40321e80 ">
            <p>The rollover process can fail to create forecasts for the new period or to expire the
              forecasts for the first period. Here are some possible reasons for failure.</p>
            <ul>
              <li>Errors in database triggers or custom validations are encountered on these objects and
                records.</li>
              <li>Account Forecast</li>
              <li>Account Product Forecast</li>
              <li>Account Product Period Forecast</li>
            </ul>
          </td>

          <td data-label="Next Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d40321e83 ">The admin or the account manger can manually recalculate forecasts for the impacted
            accounts during the next adjustment period. The admin can ensure that there are no custom
            validations or triggers in place that prevent the completion of the process.</td>

        </tr>
        <tr class="">
          <td data-label="Forecast Operation" class="slds-cell-wrap" style="vertical-align:top;" headers="d40321e74 ">Regenerate All Account Forecasts</td>

          <td data-label="When Are Notifications Sent?" class="slds-cell-wrap" style="vertical-align:top;" headers="d40321e77 ">When the forecast display configurations are changed in Setup. Keep in mind that
            configuration changes expire all existing Account Forecast records and generates new records
            to replace them. </td>

          <td data-label="Failure Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d40321e80 ">
            <p>The regeneration process can fail completely or with partially created records. Here
              are some possible reasons for failure.</p>
            <ul>
              <li>Errors in database triggers or custom validations on the Account Forecast or Account
                Period Forecast Metric objects are encountered.</li>
              <li>You exceed the data limits for Account Product Period Forecast records.</li>
              <li>You exceed the data limits for Number of Account Forecast Regenerations.</li>
            </ul>
          </td>

          <td data-label="Next Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d40321e83 ">The admin can ensure that there are no custom validations or triggers in place that
            prevent the completion of the process. If the process failed due to data limits, request
            additional capacity, or delete records as required. The account manager can try generating
            the account forecast by entering growth metrics for the account during the next adjustment
            period.</td>

        </tr>
      </tbody>
    </table>