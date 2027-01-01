---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcd7d82f829670e2f1ac58c669f3884bbb82d8cf72a52771137a26406f5a5da7
title: "Data View: ListSubscribers"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_data_view_listsubscribers.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_view_listsubscribers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e20a582d170aee8dcb6ec9daeeeb15d214619ac6085c186ad700c75ffe3159ae
description: To view subscribers on lists in your account, query the _ListSubscribers data view in Automation Studio.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Data View: ListSubscribers

To view subscribers on lists in your account, query the \_ListSubscribers data view in Automation Studio.

Dates and times are stored in Central Standard Time. Daylight Savings Time isn’t observed. To view time-related data in your time zone, set time zone user preferences.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note When profile attributes are created in Enterprise 2.0 accounts, new columns are added to the \_EnterpriseAttribute table. Data view queries in Enterprise 2.0 accounts can return results from profile attribute columns in addition to the columns listed here.

ListID and SubscriberID are indexed fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:32.80757097791798%">
          <col style="width:32.80757097791798%">
          <col style="width:14.195583596214512%">
          <col style="width:10.094637223974763%">
          <col style="width:10.094637223974763%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52814e54"> Name </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52814e57"> Description </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52814e60"> DataType </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52814e63"> Data Extension Data Type </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52814e66"> Nullable </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e54 "> AddedBy </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e57 "> The ID of the user who ran the process that added the subscriber </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e60 "> int </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e63 "> Number </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e66 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e54 "> AddMethod </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e57 "> The method by which the subscriber was added, including
              Unspecified, Webcollect, API, FTAF, Import, Move Copy, Application,
              Salesforce, Segmentation, Generic Extension, and Custom Object </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e60 "> varchar(17) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e63 "> Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e66 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e54 "> CreatedDate </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e57 "> The date the subscriber was added to the list </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e60 "> smalldatetime </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e63 "> Date </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e66 "> X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e54 "> DateUnsubscribed </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e57 "> The date the subscriber unsubscribed </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e60 "> smalldatetime </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e63 "> Date </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e66 "> X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e54 "> EmailAddress </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e57 "> The subscriber's email address </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e60 "> nvarchar(254) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e63 ">Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e66 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e54 ">ListID </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e57 ">The list ID number for the list used in the send </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e60 ">int </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e63 ">Number </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e66 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e54 ">ListName </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e57 ">The name of the list containing the subscribers </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e60 ">varchar(50) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e63 ">Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e66 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e54 ">ListType </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e57 ">
              <p>Shows whether the type is list or group </p>
              <ul>
                <li>Publication list</li>
                <li>Suppression list</li>
                <li>List</li>
                <li>Group</li>
                <li>FTAF list</li>
                <li>Unknown</li>
              </ul>
            </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e60 ">varchar(16) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e63 ">Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e66 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e54 ">Status </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e57 ">The status of the subscriber </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e60 ">varchar(12) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e63 ">Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e66 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e54 ">SubscriberID </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e57 ">The subscriber ID for the affected subscriber. This number
              represents the unique ID for each subscriber record. </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e60 ">int </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e63 ">Number </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e66 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e54 ">SubscriberKey </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e57 ">The subscriber key for the affected subscriber </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e60 ">nvarchar(254) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e63 ">Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e66 ">X </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e54 ">SubscriberType </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e57 ">The type of subscriber </td>

            <td data-label="DataType" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e60 ">varchar(100) </td>

            <td data-label="Data Extension Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e63 ">Text </td>

            <td data-label="Nullable" class="slds-cell-wrap" style="vertical-align:top;" headers="d52814e66 ">X </td>

          </tr>
        </tbody>
      </table>