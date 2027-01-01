---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08c0f96fef077e5b8dc975634435be4ed1db61be7e53cb52fb1b29b8600dc30a
title: Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf0fb2a828d73b1158c585e5d6d40b5c7790d80285cdb8750613ef4b03c53425
description: The lists file contains rows including name, description, and other information for a unique list.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Lists

The lists file contains rows including name, description, and other information for a unique list.

## Output Types

- CSV
- TAB

## Columns

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Lists">
        <caption>Lists</caption>
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47796e66">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47796e69">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47796e72">Possible Values</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47796e75">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47796e78">Character Length</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e66 ">ClientID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e69 ">The system account identifier associated with attribute set</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e72 ">-2^63 (-9,223,372,036,854,775,808) to 2^63-1 (9,223,372,036,854,775,807)</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e75 ">Numeric</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e78 ">Maximum length - big integer</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e66 ">ListID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e69 ">Identifier for list the job sent to</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e72 "> </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e75 ">Numeric</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e78 ">Maximum length - big integer</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e66 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e69 ">Name of list</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e72 "> </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e75 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e78 ">100</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e66 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e69 ">Description of list</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e72 "> </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e75 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e78 ">100</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e66 ">DateCreated</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e69 ">Date the application added the list</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e72 "> </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e75 ">Datetime</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e78 "> </td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e66 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e69 ">Status of list</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e72 ">
              <ul>
                <li>Active: A list available in the account</li>

                <li>Deleted: A list available just for tracking and reporting purposes due to deletion</li>

              </ul>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e75 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e78 ">20</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e66 ">ListType</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e69 ">Type of list</td>

            <td data-label="Possible Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e72 ">
              <ul>
                <li>Master: All Subscribers list</li>

                <li>Private: List that does not display in the default profile center</li>

                <li>Public: List that displays in the default profile center</li>

                <li>Group: A group based on a list</li>

                <li>Other: Triggered Send, Salesforce, or Microsoft Dynamics CRM hidden lists</li>

              </ul>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e75 ">String</td>

            <td data-label="Character Length" class="slds-cell-wrap" style="vertical-align:top;" headers="d47796e78 ">20</td>

          </tr>
        </tbody>
      </table>