---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86068fb5b80ca90f4b839439a4c3afac044dccebe8c8b78a6be79a38a80e15c1
title: Configure Salesforce Document Generation for Pitch Decks (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_pitch_deck.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_pitch_deck.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7760a9c87fd086d62ba31b56d12ce2175e12d6b5b0b6892cedda5b10e2da4101
description: Media planners and sales reps can generate branded pitch decks for their media proposals. To generate pitch decks for media proposals, Salesforce Document Generation is used. Admins have to configure Salesforce Document Generation to enable media planners and sales reps to generate pitch decks in their preferred formats.
products:
  - Media
release: "264"
---
# Configure Salesforce Document Generation for Pitch Decks (Beta)

Media planners and sales reps can generate branded pitch decks for their media proposals. To generate pitch decks for media proposals, Salesforce Document Generation is used. Admins have to configure Salesforce Document Generation to enable media planners and sales reps to generate pitch decks in their preferred formats.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31661e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31661e60 ">To create a data mapper:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31661e60 ">OmniStudio Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31661e60 ">To create document template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31661e60 ">DocGen Designer permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note Media Proposals is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer’s sole discretion.

Before you configure Salesforce Document Generation for pitch decks, work with the sales teams in your company to understand the type of information they want to include in their pitch decks. This information enables you to decide:

 
| Requirements | Example |
| --- | --- |
| The list of objects and fields from which information must be extracted and added to pitch decks. | Media proposals are modeled as quotes. Pitch decks can consist of information from quotes and their related records such as ad quote, ad quote line, and ad quote line target value. |
| The formats in which the pitch decks must be generated. | Media planners and sales reps can choose to generate their pitch decks in these formats: .docx, and .pptx. |

1. Configure setting to generate documents using Salesforce Document Generation.
    
    See [Enable Server-Side Document Generation Setting for the Omnistudio Package and Core](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_enable_server_side_docgen_setting_omnistudio_pkg.htm&language=en_US).
2. Provide media planners and sales reps access to generate pitck decks.
    
    See [Assign Document Generation Permission Set to Your Users](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_assign_permission_sets_twelve.htm&language=en_US) .
3. Turn on the ability to create design document templates.
    
    See [Enable Design Document Templates in Salesforce Setting](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_setup_enable_design_document_templates_in_salesforce.htm&language=en_US).
4. Create design document templates for each pitch deck format that media planners and the sales team requested for.
    
    See [Create Templates in Design Document Template With Microsoft Word or Microsoft PowerPoint](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_templates_in_design_document_template_with_microsoft_word_or_microsoft_powerpoint.htm&language=en_US), [Create Templates in Design Document Template With Microsoft 365 Word](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_templates_in_design_document_template_with_microsoft_365_word.htm&language=en_US), and [Tokens in Microsoft Word or Microsoft PowerPoint Documents](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_doc_gen_tokens_microsoft.htm&language=en_US).
5. Enable media planners and sales reps to generate pitch decks with rich text and images.
    
    See [Dynamic Content Rendering During Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_dynamic_content_rendering_thirteen.htm&language=en_US).