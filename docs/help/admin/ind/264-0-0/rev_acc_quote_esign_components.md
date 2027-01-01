---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93c62fd1d3991550780f9fc3e119a179397653d9acb9719c12094017e5727a21
title: Quote Document Generation and E-Signature Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_quote_esign_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_quote_esign_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67e82706cb74ce3a942196939348e85eb72ccb535b23a4a56012537e6055d08b
description: Review the flows, templates, DocuSign connection, and envelope actions used to generate, send, and track quote documents.
products:
  - Revenue Cloud
release: "264"
---
# Quote Document Generation and E-Signature Components

Review the flows, templates, DocuSign connection, and envelope actions used to generate, send, and track quote documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

## Flows and Quote Actions

These flows support document generation and status retrieval.

  
| Flow | Launch Action | Purpose |
| --- | --- | --- |
| Send Quote Document for E-Signature | Generate Quote Document and E-Sign | Generates the quote document, collects the recipient and message, optionally merges supporting PDFs, and sends the document through DocuSign |
| Get Envelope Status | Fetch Status | Gets the status of one document envelope. When the envelope is completed, the flow attaches the signed document to the quote. The fetch request isn't a scheduled background request and must be user-initiated. |
| Get Quote Document Envelope Statuses | Fetch Envelope Status | Gets statuses for the envelopes related to one quote and attaches completed signed documents. The fetch requests aren't scheduled background requests and must be user-initiated. |
| Set Document Envelope Quote |   | Associates a document envelope with its quote after the envelope is saved |

## Document Templates and Data Mapping

The bundle installation activates two Sales Agreement design document templates.

- QuoteGroupHierarchySalesAgreement—for quotes with line groups (default template)
- QuoteHierarchySalesAgreement—for quotes without line groups

The templates use the corresponding QuoteGroupHierarchy or QuoteHierarchy context definition and transformation to provide quote data.

Use the next steps in the bundle to provide your sales reps the required access to the underlying template files and the document-generation permissions.

## DocuSign Connection

These installed connections and the electronic signature configuration work together to send documents and get results.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20.449897750511244%">
          <col style="width:31.901840490797547%">
          <col style="width:47.6482617586912%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d159245e197">Component</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d159245e200">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d159245e203">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d159245e197 ">Authentication provider</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d159245e200 ">DocuSign</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d159245e203 ">Contains the DocuSign app credentials and OAuth endpoints</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d159245e197 ">Named credential</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d159245e200 ">DocuSignQuote</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d159245e203 ">Authenticates REST requests to the configured DocuSign environment</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d159245e197 ">Electronic signature configuration</td>

            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d159245e200 ">DocuSignCalloutNamedCredential</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d159245e203 ">Identifies the named credential used for DocuSign requests</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d159245e200 ">DocuSigneSignVendorAccountId</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d159245e203 ">Stores the DocuSign API Account ID. Replace the placeholder after
              installation.</td>

          </tr>
          <tr class="">
            <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d159245e200 ">DocuSignAnchorString and DocuSignSignerRoles</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d159245e203 ">Provides signature anchor and signer-role settings used by the sending
              implementation</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Installed Apex actions support sending and single-envelope or quote-wide synchronization. Don't change the action's inputs and outputs when configuring the process.

#### See Also

- [Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&type=5&language=en_US)