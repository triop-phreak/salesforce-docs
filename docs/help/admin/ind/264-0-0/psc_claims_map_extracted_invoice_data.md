---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50df6d2c6a62947d0676c04222779f100281268fdd394fd4ac49ae5567a8234f
title: Map Extracted Invoice Data to Standard and Custom Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_claims_map_extracted_invoice_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_claims_map_extracted_invoice_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 541c29388ba949542aeb5c78d4fe33e9f8c5086fae3d3a32efbc454ed7458a3e
description: Map invoice data that Unstructured Document Processing extracts to a standard or custom field on the PaymentRequest or PaymentRequestLine object.
products:
  - Public Sector
release: "264"
---
# Map Extracted Invoice Data to Standard and Custom Fields

Map invoice data that Unstructured Document Processing extracts to a standard or custom field on the `PaymentRequest` or `PaymentRequestLine` object.

Before you begin, complete the steps in [Claims Submission Setup Prerequisites](https://help.salesforce.com/s/articleView?id=ind.aps_claims_submission_prerequisites.htm&release=264.0.0&type=5 "Enable settings, turn on related features, and assign permissions before you configure claim submissions in Public Sector.").

Also, complete these tasks.

- [Configure a Document Schema for Invoices](https://help.salesforce.com/s/articleView?id=ind.aps_claims_create_document_ai.htm&release=264.0.0&type=5 "Configure Unstructured Document Processing in Data Cloud by importing and publishing a JSON schema that extracts invoice details and payment request line items.").
- Create a custom field on the `PaymentRequest` or `PaymentRequestLine` object, or identify an existing standard field on either object to map to.

By default, Unstructured Document Processing maps extracted invoice data to 11 fields using the supplied Document Schema. To send data to a custom field instead, add the field to the Target Field API Name picklist, and then create a field mapping. For more information about the schema, see [Configure Invoice Extraction for Claim Submission](https://help.salesforce.com/s/articleView?id=ind.aps_claims_invoice_extraction_overview.htm&release=264.0.0&type=5 "Use Unstructured Document Processing to extract supported invoice information and populate claims in the Service Provider Portal.") and [Invoice Extracted Fields Mapping](https://help.salesforce.com/s/articleView?id=ind.aps_claims_invoice_extracted_fields.htm&release=264.0.0&type=5 "Learn which invoice data is extracted into fields with Unstructured Document Processing from the Provider Portal, including invoice dates, reference numbers, line-item amounts, quantities, prices, adjustments, required formats, and custom mapping.").

1. Add the custom field to the Target Field API Name picklist.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_tip.png)
    
    Tip The Target Field API Name picklist includes only the fields in the Document Schema that you configured in Data 360. To map to a field that isn't in the list, such as `CostCenter__c`, add its API name to the picklist's values.
    
    1. From Setup, in the **Quick Find** box, enter Custom Metadata Types.
    2. Click **Claim Invoice Field Mapping**.
    3. In the Custom Fields related list, click **Target Field API Name**.
    4. In the Values related list, click **New**.
    5. In the **Target Field API Name** entry box, enter the API name of the custom field you created on the PaymentRequest or PaymentRequestLine object.
        
        For example: `CostCenter__c`
    6. Click **Save**.
2. Create the field mapping.
    1. From Setup, in the **Quick Find** box, enter Custom Metadata Types and select it.
    2. Click **Claim Invoice Field Mappings**.
        
        The field mappings are created by the Document Schema you created previously.
    3. Click **Manage Claim Invoice Field Mappings**.
    4. Click **New**.
    5. Enter a **Label**.
        
        For example: `CostCenter`
    6. Press Tab.
        
        The **Claim Invoice Field Mapping Name** field fills automatically.
    7. For **Schema Field Name**, enter the label of the field you entered for the **Target Field API Name**.
        
        For example: `CostCenter`
    8. For **Target Entity**, select **PaymentRequest** or **PaymentRequestLine**.
        
        Select the object that contains your custom field.
    9. For **Target Field API Name**, select the custom field to map your data to.
        
        For example: `CostCenter__c`
    10. Click **Save**.
3. Verify the mapping.
    1. From your Experience Cloud site, upload an invoice that contains a value for the mapped field.
    2. From the App Launcher, enter Payment Requests.
    3. Open the most recent payment request.
    4. Confirm that the value appears in the correct field.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_example.png)

Example

Your invoices include a cost center, and the Document Schema extracts it as `CostCenter`. To store that value in `CostCenter__c` on the `PaymentRequest` object, add `CostCenter__c` to the Target Field API Name picklist. Then create a mapping with `CostCenter` as the Schema Field Name and `CostCenter__c` as the Target Field API Name.

#### See Also

- [Create an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&language=en_US)
- [Process Content in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_process_content.htm&language=en_US)
- [Unstructured Document Processing](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_pre_populate_application_forms.htm&language=en_US)
- [_Public Sector Developer Guide:_ PaymentRequest](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-psc-api-objects-paymentrequest.html)
- [_Public Sector Developer Guide:_ PaymentRequestLine](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-psc-api-objects-paymentrequestline.html)