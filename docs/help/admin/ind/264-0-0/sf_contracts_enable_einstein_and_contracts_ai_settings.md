---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30855445edfa3217a9523fe55d5ba0714058fcc80e1f9708e276b06c517221cc
title: Turn On Industries Einstein AI Single Document Extraction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_enable_einstein_and_contracts_ai_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_enable_einstein_and_contracts_ai_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55c4e2d81dc9ca8db9d31c29e743b7201329eaad6a40ba0580d716d9d7362d7d
description: You must define the settings and enable standard action flows to enable users to draft clauses and extract contract details using Industries AI extraction method.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Turn On Industries Einstein AI Single Document Extraction

You must define the settings and enable standard action flows to enable users to draft clauses and extract contract details using Industries AI extraction method.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56643e81">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56643e84">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d56643e81 ">To enable Einstein and Contracts AI settings </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d56643e84 ">
              <p>CLM Admin User</p>
              <p>AND</p>
              <p>Contracts AI User</p>
              <p>AND</p>
              <p>Prompt Template
                Manager</p>
              <p>AND</p>
              <p>NLP Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Scoring Framework
                Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin: Confirm AWS Textract policies are attached to the AWS identity you use with that named credential.

1. Enable Einstein Generative AI.
    1. From Setup, in the Quick Find box, enter Einstein Setup, and then select **Einstein Setup**.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_important.png)
        
        Important If you can’t find **Einstein Setup**, ensure that your org meets the prerequisites for any generative AI features you plan to use. For more support, contact your Salesforce Account Executive (AE).
    2. Turn on Einstein.
2. Enable Industries Cloud Einstein.
    1. From Setup, in the Quick Find box, enter Industries Cloud Einstein, and then select **Industries AI Setup**.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_important.png)
        
        Important If you can’t find Industries AI Setup, ensure that your org meets the prerequisites for any generative AI features you plan to use. For help, contact your Salesforce account executive (AE).
    2. Turn on the Industries AI setup setting.
3. Enable Document Extraction in Contracts AI.
    1. From Setup, in the Quick Find box, enter Contracts AI, and then select **Contract Extraction**.
    2. Turn on Contract Document Extraction.
4. Update general settings for Salesforce files.
    1. From Setup, in the Quick Find box, enter Salesforce Files, and then select **General Settings**.
    2. Click **Edit**, and then select **Display alternative file previews**.
    3. Save your changes.
5. To enable users to process contract extraction, update the profile settings.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click **Edit** next to the profile responsible for initiating contract extraction.
    3. In the General User Permissions section, select **Run Flows**.
    4. In the Standard Object Permissions section, define full access for **Ocr Document Scan Results** , and **User External Credentials**.
    5. In the Tab Settings section, select **Default On** for Ocr Document Scan Results, Contract Extraction Results, AI Natural Language Process Results, and AI Natural Language Process Chunk Results.
    6. Save your changes.
6. Define Share Settings for all your internal users to view the contract extraction results.
    1. From Setup, in the Quick Find box, enter sharing, and click **Sharing Settings**.
    2. In the Contract Extraction Result Sharing Rules section, click **New**.
    3. Define your sharing rules.
        
        For example, Shared With: All Internal Users, and Access Level: Read/Write.
    4. Save your changes.
7. Assign the required permission sets to your users.
    1. To design clauses and extract contract and clause details from the PDF, assign these permission sets: Contracts AI Clause Designer, Contracts AI User, Prompt Template User, NLP Service, and Scoring Framework Admin.
    2. To extract contract and clause details from the PDF, assign these permission sets: Contracts AI User, Prompt Template User, NLP Service, and Scoring Framework Admin.
8. [Configure a Named Credential and External Credential for Industries Einstein AI Extraction](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_a_named_credential_and_external_credential_for_contracts_ai.htm&release=264.0.0&type=5 "A named credential stores your AWS account information. You can create a named credential in Setup. To extract contract details using Contracts AI, you must first extract values such as access keys, account ID, ARN, and IAM role from your AWS account. Use these AWS values to create an external credential and named credential. Additionally, create and assign a permission set to users.").
9. To enable a standard action flow that extracts clauses from your contract, create a Use Case Configuration for Clause Extraction.
    1. From Setup, in the Quick Find box, enter Industries AI Setup, and then select **New Use Case Configuration**.
    2. Select **Document Clause Extraction** as the configuration type, depending on the type of extraction that you require.
    3. Enter a unique configuration label.
    4. Enter a description.
    5. Click **Save and Continue**.
    6. To link your AWS account, click **Set Up**, and then accept the terms and conditions.
    7. Select the named credential that you created, or click the link to create a named credential.
    8. To activate the use case configuration, click **Activate**, and then confirm the action on the confirmation window.
        
        Similarly, you can create multiple use case configurations for clause and entity extraction. Ensure that you set up at least one use case configuration each.
10. To enable a standard action flow that extracts entities from your contract, create a use case configuration for Entity Extraction.
    1. From Setup, in the Quick Find box, enter Industries AI Setup, and then select **New Use Case Configuration**.
    2. Select **Entity Extraction** as the configuration type, depending on the type of extraction that you require.
    3. Enter a unique configuration label.
    4. Enter a description.
    5. Click **Save and Continue**.
    6. To link your AWS account, click **Set Up**, and then accept the terms and conditions.
    7. Select the named credential that you created, or click the link to create a named credential.
    8. To activate the use case configuration, click **Activate**, and then confirm the action on the confirmation window.
        
        Similarly, you can create multiple use case configurations for clause and entity extraction. Ensure that you set up at least one use case configuration each.

After enabling Einstein and Contracts AI, configure a named credential.

- **[Configure a Named Credential and External Credential for Industries Einstein AI Extraction](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_a_named_credential_and_external_credential_for_contracts_ai.htm&release=264.0.0&type=5)**  
    A named credential stores your AWS account information. You can create a named credential in Setup. To extract contract details using Contracts AI, you must first extract values such as access keys, account ID, ARN, and IAM role from your AWS account. Use these AWS values to create an external credential and named credential. Additionally, create and assign a permission set to users.