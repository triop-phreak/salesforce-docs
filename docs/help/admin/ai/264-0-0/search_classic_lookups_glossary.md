---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3e65aee045fa0ea90e834605f43b452d17c24da10478874ee3992305e462131
title: Lookup Search Glossary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_classic_lookups_glossary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_classic_lookups_glossary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f0ffee095a937760ba0bc755d4aff01e43e935591404c6aff315eba5c75d388
description: Use this cheat sheet to view what Lookup features are available in Salesforce Classic.
products:
  - Cross Cloud
release: "264"
---
# Lookup Search Glossary

Use this cheat sheet to view what Lookup features are available in Salesforce Classic.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50.495049504950494%">
        <col style="width:49.504950495049506%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21007e36">Term</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21007e39">Definition</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d21007e36 ">Standard Lookup</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d21007e39 ">Searches a limited set of fields for each object, such as the name field. Results
            are limited to 50 records at a time. You can’t sort, filter, or customize the columns
            in the results.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d21007e36 ">Enhanced Lookup</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d21007e39 ">
            <p>Searches more fields for each object. Search queries are broken into separate
              search terms, providing better matching and results. Results don’t have a lookup
              limit, and you can refine results.</p>
            <p style="margin-bottom:0;">To use this lookup feature, an admin must enable
              this.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d21007e36 ">Blank Lookup</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d21007e39 ">A lookup search when you click the lookup icon without entering a search
            term.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d21007e36 ">Lookup Auto-Complete (Instant Results)</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d21007e39 ">
            <p>All lookup searches display a dynamic list of matching records when you start
              typing in a lookup field.</p>
            <p style="margin-bottom:0;">To use this lookup feature, an admin must enable
              this.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d21007e36 ">Lookup Filters (Related Lookup Filters)</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d21007e39 ">
            <p>Admin-set filters that restrict the valid values and search results for lookup
              fields for enhanced lookup dialog searches. Can be required or optional.</p>
            <p>For
              example, you can configure the Account Owner lookup field to only show active users
              on the same record.</p>
            <p style="margin-bottom:0;">To use this lookup feature, an admin must enable
              this.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d21007e36 ">Dependent Lookups</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d21007e39 ">
            <p>Lookup fields that include lookup filters that reference fields on the current
              object record (the source) for enhanced lookup dialog searches. Can be required or
              optional.</p>
            <p>For example, you can configure the case Contact field to show only
              contacts associated with the account selected in the case Account Name field on the
              same record.</p>
            <p style="margin-bottom:0;">To use this lookup feature, an admin must enable
              this.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d21007e36 ">Lookup Dialogs (Search Layout)</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d21007e39 ">In Setup, admins define the fields that are available within the lookup dialog
            search layout. Users can add and remove fields from the list using My Columns. Users
            can’t add fields that aren’t defined in the search layout by admins.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d21007e36 ">Lookup Filter Fields (Search Layout)</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d21007e39 ">
            <p>In Setup, admins define the fields available for filtering for enhanced lookup
              searches.</p>
            <p>Users access the filters using Show Filters in the lookup dialog. Users
              can’t add fields that aren’t defined in the search layout by admins.</p>
            <p style="margin-bottom:0;">To use
              this lookup feature, an admin must enable this.</p>
          </td>

        </tr>
      </tbody>
    </table>