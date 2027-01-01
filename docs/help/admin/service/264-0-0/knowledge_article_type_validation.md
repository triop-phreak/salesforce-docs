---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75e2b31fb5f2c8be38bb856bd9240184ed3c4f54f9f1db0145335015767aff45
title: Control Data Integrity with Validation Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_article_type_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_article_type_validation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ba435bde98745b40936ed73fd4166140900e63ee8d53deaf25215ca1124db1c
description: Ensure that your article content is compliant with your company standards. Create validation rules for each article type to check whether required fields have the appropriate values based on the article’s status.
products:
  - Service Cloud
release: "264"
---
# Control Data Integrity with Validation Rules

Ensure that your article content is compliant with your company standards. Create validation rules for each article type to check whether required fields have the appropriate values based on the article’s status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117016e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117016e56 ">To create or edit validation rules for article types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117016e56 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Salesforce Knowledge</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Article Types in the Quick Find box, then select **Knowledge Article Types**.
2. Click the article type.
3. Scroll down to the Validation Rules related list or click the **Validation Rules** link at the top of the page.
4. To create a validation rule, click **New**. To edit an existing rule, click **Edit**.
5. Name the rule.
6. Make the rule active.
7. Optionally, describe what you want to control on articles of this type.
8. Specify an error condition formula and a corresponding error message.
    
    The error condition is written as a Boolean formula expression that returns true or false. When true, the article is not saved, and an error message displays. The author can correct the error and try again. Knowledge article errors always display at the top of the page, not next to the field. Write your errors descriptively so that authors know how to satisfy the validation rule. For example, identify which field is causing the error.
9. Click **Save**.

When creating validation rules on article types, consider the following limitations and functionality changes.

- If an article type page layout doesn’t include a field with a validation rule, you can’t create or edit an article of that article type. Make sure all page layouts assigned to the article type by profile include all fields with validation rules.
- The Article Currency field and the VLOOKUP function don’t support validation rules.
- When importing articles, if the import data file has a valid article with an invalid translation, the translation is created, but its translated content isn’t imported.
- Only the first validation rule error displays at the top of the page and in the import article log. If multiple errors exist but are not fixed, they are displayed on subsequent saves or imports.
- In the API, KA fields, such as Case Association Count and Archived Date, don’t support validation rules. Only KAV (article version) fields are supported in validation rules.

#### See Also

- [Knowledge Article Types](https://help.salesforce.com/s/articleView?id=service.knowledge_article_types_manage.htm&release=264.0.0&type=5 "Article types, such as FAQs and Tutorials, provide the format and structure to control how an article displays for each audience, known as a channel. For each article type you can create custom fields, customize the layout by adding or removing sections and fields, and choose a template for each channel. You can also create workflow rules and approval processes to help your organization track and manage article creation and publication.")
- [Salesforce Knowledge Help and Resources](https://help.salesforce.com/s/articleView?id=service.knowledge_map.htm&release=264.0.0&type=5 "Find the information you need about Salesforce Knowledge. Explore help documentation, developer documentation, and Trailhead modules.")