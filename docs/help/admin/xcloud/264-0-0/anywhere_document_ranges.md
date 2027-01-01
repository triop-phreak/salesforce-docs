---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06d8f2777bf62e4e0c57f0bac39647da890d13c9fa5391eda5d6d737aad0c5ec
title: Create Document Ranges in Your Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/anywhere_document_ranges.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.anywhere_document_ranges.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8909c8aaa431cf212568b1520ed370a6e70647bbfd0049e3d86b59ac0aac5df4
description: Add headings to your templates to create defined sections, called document ranges, and see how your templates are structured.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Create Document Ranges in Your Templates

Add headings to your templates to create defined sections, called document ranges, and see how your templates are structured.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr></tbody></table>

Document ranges are supported only in documents and templates. **Show Document Range** is supported only in templates.

| Heading Type | Document Range |
| --- | --- |
| Small Heading | A document range defined by a small heading includes only the content under that small heading, and ends at the start of the next heading. |
| Medium Heading | A document range defined by a medium heading includes the content and small headings under it, and ends at the start of the next medium or large heading. |
| Large Heading | A document range defined by a large heading includes the content under that large heading, and ends at the start of the next large heading. Template titles use large headings. |

1. In a template, add headings to define the different sections. The heading names become your document range names.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/images/icon_tip.png)
    
    Tip To add content via automation to your templates based on a document range, choose heading names that are consistent and shared across your business.
2. To see your document range, click the header menu, and select **Show Document Range**.
3. To keep your headings safe from accidental edits, lock them. Click the header menu, and select **Lock Edits**.

To update content with Flow Builder based on a document range, use the Edit Document or Copy Content with Live Paste actions, and select a document range placement.

- **[Considerations for Document Ranges](https://help.salesforce.com/s/articleView?id=xcloud.quip_document_range_considerations.htm&release=264.0.0&type=5)**  
    As you set up document ranges in your templates, keep in mind these considerations.

#### See Also

- [Flow Core Action for Quip: Edit Quip Document](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_quip_edit_doc.htm&type=5&language=en_US)
- [Flow Core Action for Quip: Copy with Live Paste](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_quip_live_paste.htm&type=5&language=en_US)