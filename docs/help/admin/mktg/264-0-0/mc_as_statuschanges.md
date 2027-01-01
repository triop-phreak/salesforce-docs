---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7c81e6b30226e5e410fa7c8e0a2972515104e3b45283701414fd202dd499594
title: StatusChanges
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_statuschanges.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_statuschanges.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f408bdd96ce86b737576edb681bf7ecd9aba2acbf1b6213109fab2eb2d50a4d
description: The StatusChanges file shows instances of change in a subscriber's status. Only data from the most recent six months is available.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# StatusChanges

The StatusChanges file shows instances of change in a subscriber's status. Only data from the most recent six months is available.

## Output Types

- CSV
- TAB

## Columns

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="StatusChanges">
        <caption>StatusChanges</caption>
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49763e66">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49763e69">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49763e72">Possible Values</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49763e75">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49763e78">Character Length</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e66 ">ClientID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e69 ">System account identifier associated with the attribute
              set</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e72 ">-2^63 (-9,223,372,036,854,775,808) to 2^63-1
              (9,223,372,036,854,775,807)</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e75 ">Numeric</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e78 ">Maximum length - big integer</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e66 ">SubscriberKey</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e69 ">Customer-specified subscriber unique identifier associated with
              the attribute set. By default, the value is the same as
              EmailAddress.</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e72 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e75 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e78 ">254</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e66 ">EmailAddress</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e69 ">Subscriber email address identifier associated with the attribute
              set</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e72 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e75 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e78 ">254</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e66 ">SubscriberID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e69 ">System-generated subscriber unique identifier associated with the
              attribute set. SubscriberID relates to the Subscribers file
              SubscriberID column.</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e72 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e75 ">Number</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e78 ">Maximum length - big integer</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e66 ">OldStatus</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e69 ">Previous subscriber status</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e72 ">
              <ul>
                <li>Normal</li>

                <li>Held</li>

                <li>Unsub</li>

                <li>Deleted</li>

              </ul>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e75 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e78 ">10</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e66 ">NewStatus</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e69 ">New status of subscriber</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e72 ">
              <ul>
                <li>Normal</li>

                <li>Held</li>

                <li>Unsub</li>

                <li>Deleted</li>

              </ul>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e75 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e78 ">10</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e66 ">DateChanged</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e69 ">Time and date that subscriber status change occurred</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e72 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e75 ">Datetime</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d49763e78 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>