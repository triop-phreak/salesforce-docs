---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea3d31cf524336687a4d405cbcf2ba8824633994bcea7c87e6954ef47ac31704
title: Document Clause Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_document_clause_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_clause_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: baf88bb3e88311ed73686260cbf19f7f432c698a3ef8928dc6d647ad7b377b79
description: A document clause set groups and organizes related clauses based on their variations and versions. It enables the use of standardized language in documents, ensuring consistency and accuracy.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Document Clause Sets

A document clause set groups and organizes related clauses based on their variations and versions. It enables the use of standardized language in documents, ensuring consistency and accuracy.

The set can have only one main clause, but it can include multiple alternate clauses.

The main clause in a clause set is usually the primary clause required for a specific type of document, whereas the alternate clause provides alternative language or options that users can use instead of the main clauses in certain circumstances.

## Create a Document Clause Set

Group and organize related clauses based on variations and versions.

[Configure Clause Category](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_clause_category.htm&release=264.0.0&type=5 "When creating a clause set, to categorize your clauses, select the category for the clause set. In Setup, the system admin defines the clause categories for clauses.")

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65615e127">USER PERMISSIONS NEEDED</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65615e130">&nbsp;</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d65615e127 ">To create, edit, and search document clause sets and document clauses:</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d65615e130 ">
                  <p>ClauseUser </p>
                  <p>OR</p>
                  <p>ClauseDesignerUser </p>
                  <p style="margin-bottom:0;">OR</p>
                  <p style="margin-bottom:0;">ClauseDigitalExperienceUser</p>
                </td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Document Clause Sets**.
2. Select **Create Clause Set**.
3. Enter a name for the clause set.
4. Select a default language, usage type, and clause set category.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note Clause categories are picklist options. To set the clause category options, see [Configure Clause Category](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_clause_category.htm&release=264.0.0&type=5 "When creating a clause set, to categorize your clauses, select the category for the clause set. In Setup, the system admin defines the clause categories for clauses.") .
5. Save your changes.

## Edit a Document Clause Set

You can update an existing document clause set.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65615e288">USER PERMISSIONS NEEDED</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65615e291">&nbsp;</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d65615e288 ">To create, edit, and search document clause sets and document clauses:</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d65615e291 ">
                  <p>ClauseUser </p>
                  <p>OR</p>
                  <p>ClauseDesignerUser </p>
                  <p style="margin-bottom:0;">OR</p>
                  <p style="margin-bottom:0;">ClauseDigitalExperienceUser</p>
                </td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Document Clause Sets**.
2. Select the clause set that you want to edit.
3. Change the appropriate information.
4. Save your changes.

## Delete a Document Clause Set

When you delete a document clause set, you also delete the document clauses in the set.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65615e426">USER PERMISSIONS NEEDED</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65615e429">&nbsp;</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d65615e426 ">To create, edit, and search document clause sets and document clauses:</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d65615e429 ">
                  <p>ClauseUser </p>
                  <p>OR</p>
                  <p>ClauseDesignerUser </p>
                  <p style="margin-bottom:0;">OR</p>
                  <p style="margin-bottom:0;">ClauseDigitalExperienceUser</p>
                </td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Document Clause Sets**.
2. Select the clause set to delete.
3. Click **Delete**.
4. Click **Delete** to confirm.

## Search a Document Clause Set

You can search a document clause set. Page load time for document clause set varies directly with respect to number of document clause sets that you have in your org. Maximum of 20 records are displayed at a time.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65615e571">USER PERMISSIONS NEEDED</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65615e574">&nbsp;</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d65615e571 ">To create, edit, and search document clause sets and document clauses:</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d65615e574 ">
                  <p>ClauseUser </p>
                  <p>OR</p>
                  <p>ClauseDesignerUser </p>
                  <p style="margin-bottom:0;">OR</p>
                  <p style="margin-bottom:0;">ClauseDigitalExperienceUser</p>
                </td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Document Clause Sets**.
2. Enter the document clause set name in the **Search Clause Set**.
3. Click the document clause set to view.