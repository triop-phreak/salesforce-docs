---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89f1ead7c65f927bb0643cf5c5fefca2495bcbf10bb5ae199a020d35a45dce28
title: Prepare Information-Sharing PDFs for the Provider Referral Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_prepare_information_sharing_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_prepare_information_sharing_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b720f938f581c8a7954b2b2cbe188e3a08dbbe6f4be57967286a4113b2f9f8b0
description: Create fillable PDF templates that the provider referral flow populates with constituent data that’s useful to service providers who receive the referral.
products:
  - Public Sector
release: "264"
---
# Prepare Information-Sharing PDFs for the Provider Referral Flow

Create fillable PDF templates that the provider referral flow populates with constituent data that’s useful to service providers who receive the referral.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61137e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61137e63 ">To access and modify provider referral flow Omnistudio components: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61137e63 ">OmniStudio Admin AND Provider Management Access</td>

          </tr>
        </tbody>
      </table>

Enable caseworkers to give service providers a PDF with information about referred constituents so that the providers can deliver their service more effectively.

The provider referral guided flow includes three PDF form templates that share constituent data from relevant objects with service providers. When caseworkers create referrals by using the provider referral guided flow, they select a template, and the flow creates a PDF filled with data from the referred constituent’s records. The flow attaches the PDF to the referral for the provider’s reference.

ShareChildWelfareInformation.pdf

Adds information about the referred constituent from the Account, Assessment Question, Assessment Question Response, Benefit Assignment, Case, Contact, Goal Assignment, and Party Relationship Group objects.

ShareJobCounselingInformation.pdf

Adds information about the referred constituent from the Account, Benefit Assignment, Contact, Goal Assignment, and Person Employment objects.

ShareWorkshopInformation.pdf

Adds information about the referred constituent from the Contact object.

Customize the PDF templates that we provide, or create your own and upload them to Public Sector. Then, update the provider referral flow to fill the PDF template with information from constituent records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note Creating and customizing PDF templates requires Adobe Acrobat Pro, which is sold separately. Make sure that your PDF templates meet the requirements in [Fill a PDF From Omniscript Using Omnistudio Data Mapper](https://help.salesforce.com/s/articleView?id=xcloud.os_fill_a_pdf_from_omniscript_using_dataraptor.htm&type=5&language=en_US).

The PDF templates are available as documents in Salesforce Classic.

## Customize a Provider Referral Information-Sharing PDF Template

Download one of the templates we provide and customize it by using Adobe Acrobat Pro.

1. In the Lightning Experience header, click your profile picture, and then select **Switch to Salesforce Classic**.
2. On the Documents tab, from the Folders menu, select **PSSOutboundReferralTemplates**.
3. Select the template that you want to customize, click **View file**, and then download it.
4. In Adobe Acrobat Pro, modify the template.
    
    For example, include a custom field from an object or include information about the referred constituent from a different object.
5. To replace the original PDF template with your new version, in the PSSOutboundReferralTemplates folder, select the template, click **Replace Document**, and then upload your customized PDF template.

The Create Outbound Referral Omniscript uses the Integration Procedure OutboundReferral/GetClientDetailsForSelectedTemplates to fetch the data from client records that the Provider Referral flow adds to the PDF templates. To fetch the data that you want to add to a modified PDF template, customize this Integration Procedure.

The Omniscript uses the Data Mapper PSSOutboundReferralFillPDFTemplates to map data from the Omniscript JSON to PDF fields. To map data to any new fields that you added to a PDF template, customize this Data Mapper.

## Create and Upload a Provider Referral Information-Sharing PDF Template

Create a fillable PDF template by using Adobe Acrobat Pro and upload it to Public Sector.

1. In Adobe Acrobat Pro, create a fillable PDF that includes tables for each object whose data you want to share with providers. We recommend that you look at our included template for ideas.
2. When your PDF template is ready, in Public Sector, switch to Salesforce Classic.
3. On the Documents tab, from the Folders menu, select **PSSOutboundReferralTemplates**.
4. Click **New Document.**
5. Enter a document name, and then press Tab to automatically populate the unique API name for the document.
6. Upload your PDF template.

The Create Outbound Referral Omniscript uses the Integration Procedure OutboundReferral/GetClientDetailsForSelectedTemplates to fetch the data from client records that the Provider Referral flow adds to the PDF templates. To fetch the data that you want to add to your PDF template, customize this Integration Procedure

The Omniscript uses the Data Mapper PSSOutboundReferralFillPDFTemplates to map data from the Omniscript JSON to PDF fields. To map data to the fields in your PDF template, customize this Data Mapper.

To add data to your PDF template, add PDF Actions to the Omniscript.

#### See Also

- [Create an Omnistudio Data Mapper Interface to Map Omniscript Data to a PDF](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_dataraptor_interface_to_map_omniscript_data_to_a_pdf_23241.htm&type=5&language=en_US)
- [Map Omniscript Fields to a PDF](https://help.salesforce.com/s/articleView?id=xcloud.os_map_omniscript_fields_to_a_pdf_23284.htm&type=5&language=en_US)
- [Add a PDF Action to an Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_pdf_action_to_an_omniscript_23325.htm&type=5&language=en_US)