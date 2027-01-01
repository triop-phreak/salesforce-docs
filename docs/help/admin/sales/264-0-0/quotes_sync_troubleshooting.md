---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33472a16ff812b628f37ca75b294f67d1cc8611611152bdfd219bb35d130d887
title: Troubleshooting Quote Syncing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/quotes_sync_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.quotes_sync_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdf309f371191325d6c7f6f970e8b1a455863d3755193e27abd09f9e6a4b2c0c
description: Errors can occur when you try to sync quotes under certain conditions. Review common error messages, and learn how to resolve them. If you don’t have the appropriate permissions, contact your Salesforce admin.
products:
  - Sales Cloud
release: "264"
---
# Troubleshooting Quote Syncing

Errors can occur when you try to sync quotes under certain conditions. Review common error messages, and learn how to resolve them. If you don’t have the appropriate permissions, contact your Salesforce admin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">In Sales, also available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44467e82">Quote Sync Error</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44467e85">Resolution</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Quote Sync Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e82 ">This quote can't be synced because it has inactive or archived products.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e85 ">
              <ul>
                <li>If the product isn’t active, edit the product and select the
                  <samp class="parmname">Active</samp> checkbox.
                </li>

                <li>If the product has been archived and the opportunity isn’t closed, delete the
                  product.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Quote Sync Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e82 ">This quote can't be synced because it has an inactive or archived price book.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e85 ">
              <ul>
                <li>If the price book isn’t active, edit the price book and select the
                  <samp class="parmname">Active</samp> checkbox.
                </li>

                <li>If the price book has been archived and the opportunity isn’t closed, delete the price
                  book.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Quote Sync Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e82 ">This quote can't be synced because it has inactive or archived list prices.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e85 ">
              <ul>
                <li>If the list price isn’t active, edit the list price and select the
                  <samp class="parmname">Active</samp> checkbox for the list price.
                </li>

                <li>If the list price has been archived and the opportunity isn’t closed, delete the list
                  price.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Quote Sync Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e82 ">This quote can't be synced because it has an inactive currency.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e85 ">Activate the currency from Setup by entering <kbd>Manage Currencies</kbd>
              in the <samp class="parmname">Quick Find</samp> box, then selecting <strong class="uicontrol">Manage
                Currencies</strong>.</td>

          </tr>
          <tr class="">
            <td data-label="Quote Sync Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e82 ">This quote can't be synced because one or more of the schedules for the opportunity
              products have changed since the quote was created.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e85 ">Create a different quote and sync it, or open the product, delete the schedule, and
              then re-create the schedule.</td>

          </tr>
          <tr class="">
            <td data-label="Quote Sync Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e82 ">This quote can't be synced because another quote that’s being synced for this
              opportunity is locked due to a workflow approval process. Opportunities can only sync with
              one quote at a time.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e85 ">To unlock the other quote, finish the approval process or recall the request for
              approval.</td>

          </tr>
          <tr class="">
            <td data-label="Quote Sync Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e82 ">The SyncedQuote field is read only within a trigger.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d44467e85 ">Determine whether your Salesforce org is using an Apex trigger that’s attempting to
              modify the <samp class="parmname">SyncedQuote</samp> field. The <samp class="parmname">SyncedQuote</samp>
              field is read only and can’t be modified with a trigger. An admin can modify the
              trigger.</td>

          </tr>
        </tbody>
      </table>