---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ed570cd73148e7e02fef9c6ecdda6b15375a96d152b94147ccc21fca59036da
title: Set Up Document AI for Health Referral Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_document_ai_health_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_document_ai_health_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 087bdb55a5ae7e173247082f0a4ba29045a72cf088d4076f5a32d9bc3ca5dfeb
description: Use AI to extract information about incoming external clinical service faxes. Automate the process to minimize the workload for referral intake coordinators.
products:
  - Health
release: "264"
---
# Set Up Document AI for Health Referral Management

Use AI to extract information about incoming external clinical service faxes. Automate the process to minimize the workload for referral intake coordinators.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d192747e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d192747e68 ">To set up Document AI for Health:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d192747e68 ">
              <p>Health Cloud Foundation permission set</p>
              <p>AND</p>
              <p>Disease Surveillance permission set</p>
              <p>AND</p>
              <p>Data Cloud Architect permission set</p>
              <p>AND</p>
              <p>Document AI for Health permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Context Service Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d192747e68 ">To create and activate extraction templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d192747e68 ">
              <p style="margin-bottom:0;">Document AI permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Document AI for Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_pdf_ingestion_idp.htm&release=264.0.0&type=5 "Leverage the Document AI for Health with generative AI capabilities to automatically extract data from PDFs, such as patient health details from lab reports or disease definitions from external health authorities, and map the data to Health Cloud objects. Create custom templates for your organization’s use cases and enable batch processing for multiple files to lower administrative overhead and speed up processing times. Enhance data accuracy and minimize errors by reducing manual data entry efforts. Ensure timely and consistent data capture, and scale operations efficiently as your document volumes grow. Match each document to the right template automatically, so teams spend less time choosing templates and avoid extracting the same file more than once. Act on a single urgent document, or process a high volume of documents together. Extract files that stay in Amazon S3, without copying them into Salesforce first.")
- [Customize Context Definition for Document Extraction](https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_idp_customize_context_definition.htm&release=264.0.0&type=5 "Your case intake specialists can adapt Document AI for Health for their specific requirements. Customize a standard context definition to inherit all core components, such as nodes, attributes, and mappings, and extend the context definition based on your requirements by adding custom components. Support unique use cases by making sure that no critical data is missed during PDF extraction, which strengthens overall disease data management.")
- [Create Custom Extraction Templates](https://help.salesforce.com/s/articleView?id=ind.hc_admin_document_ai_custom_template.htm&release=264.0.0&type=5 "Create extraction templates tailored to your organization's specific document types and business requirements. Define what information Document AI extracts by setting up context definitions with nodes (objects) and attributes (fields) for your unique document structure. Capture data from sources such as physician summaries or referral documents, including demographic information, care instructions, identified risks, or medication details. Define mappings to ensure Document AI maps the extracted information accurately to the Health Cloud data model.")

## Set Up Document AI for Health

1. In Setup, find and select **Public Health Settings**.
2. Follow the guided setup to set up Document AI for Health.

## Clone the PatientReferral Context Definition

1. From Setup, find and select **Context Definitions**.
2. On the Standard Definitions tab, find the **PatientReferral** row.
3. From the row dropdown, select **Clone**.
4. Enter a name for the clone, such as `PatientReferralClone`, and then save the clone.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip Your cloned definition appears on the **Custom Definitions** tab.

## Copy the PatientReferral Document Template Description

1. From Setup, find and select **Document AI for Health**.
2. Open the **PatientReferral (standard)** template.
3. Next to Description, click the pencil icon.
4. Copy the description text, and save it where you can find it again.
5. Close the description and return to the Document AI for Health page.

## Clone the Patient Referral: Resolve Duplicates and References Flow

1. From Setup, find and select **Flows**.
2. Find and select the **Patient Referral: Resolve Duplicates and References** flow.
3. To clone the flow, in the Flow Builder toolbar, click **Save As Flow**.
4. Enter a label, API name, and description for the cloned flow and then click **Save**. The cloned flow automatically opens in Flow Builder.
5. Activate your flow.

## Create a New Extraction Template

1. From Setup, on the Document AI for Health page, select **New Extraction Template**.
2. Enter a template name.
3. In the Description field, paste the description you copied from the PatientReferral (standard) template.
4. In the **Large Language Model** field, select a model. To get the best extraction results, select the latest available model.
5. Enter a confidence threshold, such as `80`.
6. Select **Done**.
7. In the **Select a flow to run after the transformation step is complete** field, select the cloned version of the Patient Referral: Resolve Duplicates and References flow.
8. In the**Select a flow to run after the record is saved** field, select the Patient Referral: Link Content Document To Clinical Service Request flow.
9. Under **Context Definition**, select the clone you created (for example, PatientReferralClone). The field names and prompts populate automatically.
10. Under **Context Mapping**, select **PatientReferral\_Mapping**.
11. Save your work.

## Activate the Cloned PatientReferral Context Definition

1. From Setup, find and select **Context Definitions**.
2. Select the Custom Definitions tab.
3. Open your cloned definition (for example, PatientReferralClone).
4. Select **Save** to activate it.

## Activate the New Extraction Template

1. From Setup, find and select **Document AI for Health**.
2. Open your extraction template.
3. Select **Activate**.

## Turn on Batch Document AI for Health

1. In Setup, find and select **Batch Document AI for Health**.
2. Turn on Batch Document AI for Health.