---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d8d885e8be584728c85074379c9401b3d396a81e2aa21c405ad637d1227c9e0
title: Create and Upload a Document Template for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_create_document_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_document_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c51139565bda6a0700cb781cb219e9678643fad4b7b68ccfac218f473972e842
description: Simplify and automate the generation of home visit budget documents by using document templates. Depending on your business needs, design a template with an appropriate structure, content, format, and variables. You can also include tables, paragraphs, columns, and images.
products:
  - Health
release: "264"
---
# Create and Upload a Document Template for Home Health

Simplify and automate the generation of home visit budget documents by using document templates. Depending on your business needs, design a template with an appropriate structure, content, format, and variables. You can also include tables, paragraphs, columns, and images.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on
                license
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91914e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91914e62 ">To create and upload document templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91914e62 ">
              <p>DocGen Designer</p>
              <p>or</p>
              <p style="margin-bottom:0;">DocGen User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create a sample document that you want to use as a template for budget documents in Microsoft Word or Microsoft PowerPoint.
    
    [Use variables in your template, as necessary](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_budget_document_variables.htm&release=264.0.0&type=5 "Create a sample document that you want to use as a template for budget documents and incorporate variables in your template, as necessary.").
2. [Create a document template record and upload the sample template.](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_templates_in_design_document_template_with_microsoft_word_or_microsoft_powerpoint.htm&type=5&language=en_US)
    1. From the App Launcher, find and select **Design Document Template**.
    2. Click **Create Template**.
    3. Enter HomeHealthPatientBudget as the template name. Use this exact name to make sure that the right document template is used to generate the budget documents.
    4. Depending on the sample template that you created earlier, select **Microsoft Word** or **Microsoft PowerPoint** as the template type.
    5. Select **JSON** as the token mapping method.
    6. Select the document template usage type.
    7. Upload the Microsoft Word or Microsoft PowerPoint document, and save your changes.
    8. Click **Activate**.
3. [Share the document file](https://help.salesforce.com/s/articleView?id=experience.collab_files_sharing_people_lex.htm&type=5&language=en_US) with care coordinators and user groups so that they can generate the budget documents.
    
    Make sure you've configured the right user groups in your org.
    
    1. From the App Launcher, find and select **Files**.
    2. Select the budget document template file, and click **Share**.
    3. Select **People** or **Groups**.
    4. Select one or more users or groups, and then give them the Viewer access.
    5. Click **Share**.

Your care coordinators can now use the document template to generate the budget documents for home visits.

- **[Variables for Home Health Budget Document Template](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_budget_document_variables.htm&release=264.0.0&type=5)**  
    Create a sample document that you want to use as a template for budget documents and incorporate variables in your template, as necessary.

#### See Also

- [_Salesforce Help_: Manage Quoting and Budgeting of Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_budget_quote.htm&type=5&language=en_US)
- [_Salesforce Help_: Variables or Tokens in Document Template](https://help.salesforce.com/s/articleView?id=ind.doc_gen_tokens_in_microsoft_word_or_microsoft_powerpoint_documents.htm&type=5&language=en_US)
- [_Salesforce Help_: Create Document Templates](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_templates_in_design_document_template_with_microsoft_word_or_microsoft_powerpoint.htm&type=5&language=en_US)