---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d068f590ab896f0a0650adb7a3087cee523e9ccef665a20279de633b3b30cb7f
title: Set Up Disclosure Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_configure_disclosure_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_configure_disclosure_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 905893a3e9be05d6380fa3395978b40e6a60b469a7a8c1eed8888ba8618218ec
description: Use Omnistudio Document Generation to generate disclosures using the client-side or server-side Omniscripts.
products:
  - Net Zero
release: "264"
---
# Set Up Disclosure Document Generation

Use Omnistudio Document Generation to generate disclosures using the client-side or server-side Omniscripts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d20854e76">Permission Set Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20854e76 ">To develop document template:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20854e76 ">
                <p>Omnistudio Admin</p>
                <p>AND</p>
                <p style="margin-bottom:0;">DocGen Designer</p>
              </td>

            </tr>
          </tbody>
        </table>

To use Omnistudio Document Generation with Disclosure and Compliance Hub, see [Post-Install Steps for Foundation Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_post_install_steps_for_foundation_document_generation__389397.htm&type=5&language=en_US).

A document template defines the structure, content, and format of generated disclosure documents. You can generate documents based on a document template as part of an Omniscript-based guided interaction flow. Make sure that tokens you use in the Microsoft Word or Microsoft PowerPoint document template are for the assessment objects, such as Assessment Question and Assessment Question Response. During document generation, tokens are replaced with actual data in the generated document.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)

Note When creating disclosure report templates with Google Docs, you can’t configure data mappers to transform data.

Here's an image that shows a sample document template with tokens for assessment objects.

![Sample document template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/net_zero_admin/images/nzc_dch_disclosure_doc_template.png)

For more information, see [Foundation Document Templates](https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_document_templates_392430.htm&type=5&language=en_US).

## Retrieve a Document Template Global Key

Use the sample code to get the global key for the document template that you created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20854e166">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20854e166 ">To run a query in the developer console:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20854e166 ">View All Data</td>

              </tr>
            </tbody>
          </table>

1. From the Setup menu, select **Developer Console**.
2. Click **Query Editor** and enter this query.
    
    `SELECT Id, IsActive, Name, Type, VersionNumber, GlobalKey from DocumentTemplate WHERE IsActive = true`
3. Click **Execute**.