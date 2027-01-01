---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05b726099c9d2e8c819745b3ebb433d0a3407a600314ff276135c29b23ace697
title: Sync Custom Fonts Across Orgs for Consistent Document Styling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_sync_custom_fonts_docgen_two.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_sync_custom_fonts_docgen_two.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e723921dca7279d12dba20c6566cb0bbd2f057cb370708b490079ec6d9d533ca
description: Syncing custom fonts maintains consistent formatting in generated documents when using Omnistudio Document Generation. Make sure to sync fonts whenever you add or delete custom fonts from the Docgen Custom Fonts Library.
products:
  - Omnistudio Document Generation
release: "264"
---
# Sync Custom Fonts Across Orgs for Consistent Document Styling

Syncing custom fonts maintains consistent formatting in generated documents when using Omnistudio Document Generation. Make sure to sync fonts whenever you add or delete custom fonts from the Docgen Custom Fonts Library.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11362e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11362e72 ">To sync custom fonts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11362e72 ">System Admin</td>

          </tr>
        </tbody>
      </table>

Before you begin: Make sure that each custom font file and the total size of the Docgen Custom Fonts Library stay within the supported size limits. By default, each font file can be up to 5 MB, and the total library size can be up to 50 MB. To increase either limit, contact your Salesforce account representative. The maximum supported total size for the library is 100 MB.

1. From Setup, in the Quick Find box, enter Document Generation, and then select **Custom Fonts Configuration**.
2. To synchronize all font updates, additions, or deletions and to ensure they’re available for document generation, click **Sync**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)

Note If the custom fonts aren’t applied in the generated document or an error occurs, wait for the Sync Fonts button to re-enable and sync the fonts again.