---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 961a4439a3fa0adb96632cea83c21093a90a5eb1122d7a411cfeb4c3b3b66ed6
title: Configure the Group Benefits Document Generation Omniscript for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_group_benefits_app_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_group_benefits_app_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a903736c57470427c1dd343143aabdb3c582cf81a7d104ff39bda74e4af2892
description: The Document Generation Omniscript creates documents in .pdf and .docx format based on a template. Configure the Omniscript with details about your document template. To meet specific business requirements, you can customize the Omniscript and the template used to create quote documents. You can also create versions of the template to use in other document generation workflows.
products:
  - Health
release: "264"
---
# Configure the Group Benefits Document Generation Omniscript for Health Cloud

The Document Generation Omniscript creates documents in .pdf and .docx format based on a template. Configure the Omniscript with details about your document template. To meet specific business requirements, you can customize the Omniscript and the template used to create quote documents. You can also create versions of the template to use in other document generation workflows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, the Insurance managed package, and the Insurance Industries Extension managed package</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d179318e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179318e66 ">To edit Omniscripts: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179318e66 ">Omnistudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

The Document Generation Omniscript requires Omnistudio Document Generation. To allow non-designer users to generate documents, you must add a DocGen Permission Set to the Omnistudio Permission Set Group for non-designer users. For details, see [Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_document_generation_overview_389381.htm&language=en_US).

1. Enable Server-Side document generation. See [Enable Server-Side Document Generation Setting](https://help.salesforce.com/s/articleView?id=ind.doc_gen_enable_server_side_docgen_setting_omnistudio_pkg.htm&language=en_US).
2. Create a document template for small group quotes.
    1. Copy and paste this sample template text into a .docx file. The merge fields in this sample automatically incorporate data related to a small group quote.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:25%">
                  <col style="width:25%">
                  <col style="width:25%">
                  <col style="width:25%">
                </colgroup>
                <tbody>
                  <tr class="">
                    <td class="slds-cell-wrap" colspan="4" style="vertical-align:top;">{{AccountIdName}}</td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">
                      <p>{{AccountAddress1}}</p>
                      <p>{{AccountAddress2}}</p>
                      <p>{{City}}, {{State}} {{ZipCode}}</p>
                      <p style="margin-bottom:0;">{{AccountPhoneNumber}}</p>
                    </td>

                    <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">
                      <p>Created Date: {{CreatedDate}}</p>
                      <p>Expiration Date: {{ExpDate}}</p>
                      <p style="margin-bottom:0;">Quote Number: {{QuoteNum}}</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">PRODUCT NAME</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">QUANTITY</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">SALES PRICE</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">TOTAL PRICE</td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">{{#Products}}{{ProductName}}</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">{{Quantity}}</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">{{SalesPrice}}</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">{{TotalPrice}}{{/Products}}</td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" colspan="4" style="vertical-align:top;">
                      <p>Effective Date: {{EffectiveDate}}</p>
                      <p>End Date: {{EndDate}}</p>
                      <p>Term: {{Term}}</p>
                      <p>Total Premium for Term: {{TotalPremium}}</p>
                      <p style="margin-bottom:0;">Monthly Premium:
                        {{MonthlyPremium}}
                      </p>
                    </td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" colspan="4" style="vertical-align:top;">QUOTE ACCEPTANCE INFORMATION</td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" colspan="4" style="vertical-align:top;">
                      <p>Signature _________________________</p>
                      <p>Name _________________________</p>
                      <p>Title _________________________</p>
                      <p style="margin-bottom:0;">Date _________________________</p>
                    </td>

                  </tr>
                </tbody>
              </table>
    2. Add formatting and add or remove merge fields to meet your business requirements.
    3. Upload the template to Document Template Designer. See [Create a Microsoft Word or Microsoft PowerPoint Template for OmniStudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_foundation_ms_word_or_ms_powerpoint_template.htm&language=en_US).
3. To give standard and Experience Cloud site users access to the document template, add standard, customer community, customer community plus, and partner community users to the Docgen Document Template Library. Or, in Files, click the action menu for your document template, click **Share**, and then select users to share the template with.
4. Determine the DocumentTemplateID and TemplateContentVersionID. You specify these values in the Document Generation OmniScript.
    1. From the Setup menu, select **Developer Console**.
    2. Run the query SELECT Id, Name FROM DocumentTemplate.
    3. In the query results, copy the Id value for your document template and save it for later. You enter this ID in the Document Generation OmniScript properties.
    4. Run the query SELECT Id, Name, ContentDocumentId FROM DocumentTemplateContentDoc WHERE name like 'DocumentTemplateID%'. In the query, replace DocumentTemplateID with the ID you retrieved in the previous query. Make sure you include % after your ID value to indicate wildcard characters.
    5. In query results, copy the ContentDocumentId value for your document template.
    6. Run the query SELECT Id, Title, LatestPublishedVersionId FROM ContentDocument WHERE Id = 'ContentDocumentId'. In the query, replace ContentDocumentId with the ID you retrieved in the previous query.
    7. In the query results, copy the LatestPublishedVersionId value for your document template and save it for later. You enter this ID in the Document Generation OmniScript properties.
5. From the App Launcher, find and select **OmniScripts**.
6. Click **GroupBenefits/DocumentGeneration**, and then open the latest version of the DocumentGeneration Omniscript.
7. Select the SetDocumentGenerationInputParameters step and then click the Properties panel and enter values for these fields.
    
     
    | Field | Value |
    | --- | --- |
    | DocumentTemplateId | The ID of the document template from the query you ran in the previous step |
    | TemplateContentVersionId | The LatestPublishedVersionId of the document template from the query you ran in the previous step |
    | DocumentName | A descriptive name |
    | RecordId | %quoteRecordId% |
8. Click **Activate Version**.
9. To customize the Omniscript, click **New Version**, edit Omniscript elements, and activate your customized version.
    
    To use your customized Document Generation Omniscript in workflows unrelated to quotes, edit the document template and Omnistudio Data Mapper information.
    
    1. In the SetDocumentGenerationInputParameters step, customize the document template properties.
    2. In the GetQuoteData and TransformQuoteData steps, specify the appropriate Data Mappers. For example, if you’re using the Omniscript to generate documents for a contract, enter Data Mappers that get and transform contract data.