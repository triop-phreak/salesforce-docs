---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8ed5c11320634f690fbb4382f7948892f5e9003d38a61a2c98db51dabb13971
title: Using the Conversion Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_sitemap_conversion_report_using.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_sitemap_conversion_report_using.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 178d9151618c448dc0eddc7ff0e4db75c8db4bb07bf1ef51a2a547432a459d77
description: Following sitemap conversion, the sitemap conversion tool provides a report detailing the changes made, any errors during the conversion process, and other areas of the sitemap that require added attention.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Using the Conversion Report

Following sitemap conversion, the sitemap conversion tool provides a report detailing the changes made, any errors during the conversion process, and other areas of the sitemap that require added attention.

The top of the conversion report column provides buttons containing statistical information about the conversion. Clicking on any button shifts the report column view to a section providing itemized actions required to repair the sitemap for use in Data 360, or informational details about changes applied to the sitemap.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17269e41">Category</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17269e44">Button</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17269e47">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d17269e41 ">Action</td>

          <td data-label="Button" class="slds-cell-wrap" style="vertical-align:top;" headers="d17269e44 ">Errors</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17269e47 ">Lists issues that require manual intervention before the sitemap can function.
            For example, code settings that require mandatory repair or replacing functions that
            no longer exist.</td>

        </tr>
        <tr class="">
          <td data-label="Button" class="slds-cell-wrap" style="vertical-align:top;" headers="d17269e44 ">To-Do</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17269e47 ">
            <p dir="ltr">Identifies incomplete conversion where the tool successfully migrated the
              structure, but couldn’t determine specific business logic settings for completion. </p>
            <p style="margin-bottom:0;" dir="ltr">The conversion process leaves placeholder values that require manual
              intervention. For example, manually replacing placeholders with specific
              strings.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Button" class="slds-cell-wrap" style="vertical-align:top;" headers="d17269e44 ">Review</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17269e47 ">
            <p dir="ltr">These messages call out any Marketing Cloud Personalization
              (Evergage-specific) values that were removed, non-critical changes requiring
              validation, any omitted configuration (like explicit consent), and so on. </p>
            <p style="margin-bottom:0;" dir="ltr">These changes are non-blocking. However, we strongly suggest reviewing
              them prior to deployment of your sitemap.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d17269e41 ">Information</td>

          <td data-label="Button" class="slds-cell-wrap" style="vertical-align:top;" headers="d17269e44 ">Applied</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17269e47 ">Complete list of applied changes to the sitemap during conversion. </td>

        </tr>
        <tr class="">
          <td data-label="Button" class="slds-cell-wrap" style="vertical-align:top;" headers="d17269e44 ">Info</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17269e47 ">List of deprecated features removed or optional JavaScript code refactoring
            suggestions where appropriate. </td>

        </tr>
      </tbody>
    </table>

When using the conversion report, keep these considerations in mind:

- Each individual message in the report also acts as a link to the specific sitemap location described. Clicking any report message shifts the output view in the center column to the associated sitemap location.
- Wherever possible, each message provides additional details about changes made, guidance for any proposed changes, or other contextual information associated directly with the message. To open and view this additional information, click the right arrow ( > ) next to the message.
- When you select any Action or Information button, the report remains fixed on that view until you click another button to change it.
- To reset the conversion report to the initial view, click the **View All** button.