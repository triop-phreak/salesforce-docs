---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c66ce57301287f3888a186d42d79fbcffce11a048fc425239a434481dedb917
title: Set Up SmartFill for an Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_document_ai_smartfill_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_smartfill_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0dc3aa8579386a054b7afa7c78b63064974381f74948a080ed96de75d3133e49
description: Map object fields to fields in a sample document, and add the Edit with SmartFill action to the record page so users can update records from files.
products:
  - Data 360
release: "264"
---
# Set Up SmartFill for an Object

Map object fields to fields in a sample document, and add the **Edit with SmartFill** action to the record page so users can update records from files.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d57944e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57944e72 ">To add actions to a Lightning record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57944e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57944e72 ">To use the Edit with SmartFill action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57944e72 ">Read and View All access to Document AI configurations</td>

          </tr>
        </tbody>
      </table>

**Before you begin**

- Complete the Document AI requirements. See [SmartFill for Document AI](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_smartfill.htm&release=264.0.0&type=5 "Use SmartFill to extract information from a file and automatically populate fields in a Salesforce record. Admins configure SmartFill for an object in Object Manager, without Apex code or a screen flow. Users can then run it from a record page and review the suggested values before applying them.").
- Get a sample file that's representative of the files your users process. For example, to set up SmartFill for contacts, use a typical resume. For supported file types, see [Document AI](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai.htm&release=264.0.0&type=5 "Document AI in Data 360 uses large language models (LLMs) to extract structured data from unstructured documents such as invoices, resumes, lab reports, and purchase orders.").

Each object has one SmartFill configuration. Configure the object in Object Manager, and then add the **Edit with SmartFill** action to the object's record page in Lightning App Builder.

1. From Setup, open Object Manager.
2. Open the object that you want to configure, and click **SmartFill**.
3. Click **Get Started**.
4. Upload your sample file, and click **Extract and Review**.
    
    The Review Setup page shows the file and the extracted fields. For each extracted field, Document AI suggests an object field, a mapped document field, and the extracted value.
5. Select the LLM that SmartFill uses to extract data.
6. Review the extracted fields and update the mappings.
    - To map an object field to a different document field, click the edit icon, select a **Mapped document field**, and click **Save**.
    - To control how Document AI formats or interprets a value, click the edit icon, enter the extraction instructions, and click **Save**. For example, for a phone field, enter `no hyphens or parentheses`.
    - To add a mapping, click **Add field**. To remove a mapping, click the delete icon next to it.
7. **Optional:** To give Document AI instructions that apply to every field, click **Global extraction instructions**, enter your prompt, and click **Save**. For example, enter `Always format dates as YYYY-MM-DD`.
8. Click **Save configuration**, and confirm.
    
    The **SmartFill Setup** page shows the file, the saved configuration, and the field mappings.
9. Open a record of the object. From Setup, click **Edit Page**.
10. In Lightning App Builder, select the highlights panel, click **Add Action**, and select **Edit with SmartFill**.
11. Save the page. If prompted, activate it.
    
    The **Edit with SmartFill** action appears on the record page.

Test the configuration with a real file. See [Update a Record with SmartFill](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_smartfill_update_record.htm&release=264.0.0&type=5 "Use SmartFill to extract data from a file and suggest updates to mapped record fields. Review the suggested values before applying them to the record.").

#### See Also

- [SmartFill for Document AI](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_smartfill.htm&release=264.0.0&type=5 "Use SmartFill to extract information from a file and automatically populate fields in a Salesforce record. Admins configure SmartFill for an object in Object Manager, without Apex code or a screen flow. Users can then run it from a record page and review the suggested values before applying them.")
- [Update a Record with SmartFill](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_smartfill_update_record.htm&release=264.0.0&type=5 "Use SmartFill to extract data from a file and suggest updates to mapped record fields. Review the suggested values before applying them to the record.")
- [Document AI](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai.htm&release=264.0.0&type=5 "Document AI in Data 360 uses large language models (LLMs) to extract structured data from unstructured documents such as invoices, resumes, lab reports, and purchase orders.")
- [Billing Considerations for Document AI](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_billing_considerations.htm&release=264.0.0&type=5 "Document AI uses Data 360 to extract structured data from unstructured documents and Flex Credits to call generative AI. Use of Document AI impacts the consumption of credits in these usage types.")