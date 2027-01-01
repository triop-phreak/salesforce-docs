---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2944513cda22d4e21a22343c0299d0ea6bfd5a8fda2faa5e6ad3fadaa4febd4
title: How to Answer CRM Analytics Template Custom Wizard Questions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_custom_wizard_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_custom_wizard_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c204d93360d0eb9f9aba2bcd9854e3e8db9da9b7d346ce0aa867d680ee5c68f
description: Some CRM Analytics templates include a custom configuration wizard, which asks you a series of questions about your data. Follow these general guidelines to get the best result. Help for each template with a custom wizard provides details for that template.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# How to Answer CRM Analytics Template Custom Wizard Questions

Some CRM Analytics templates include a custom configuration wizard, which asks you a series of questions about your data. Follow these general guidelines to get the best result. Help for each template with a custom wizard provides details for that template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54813e34">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54813e34 ">To create and manage the Adoption Analytics app:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54813e34 ">Manage CRM Analytics Templated Apps</td>


        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54813e34 ">To use the Adoption Analytics app:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54813e34 ">Use CRM Analytics Templated Apps</td>

        </tr>
      </tbody>
    </table>

- Most questions provide answers in pick lists showing fields from Salesforce objects. The lists include standard Salesforce fields and any custom fields you’ve set up on an object. Answer these questions by selecting from the fields shown. Most questions of this type let you choose only one field, and some let you choose multiple fields.
- You can choose a field from an object only one time. After you select a field, it’s no longer available as an answer to other questions.
- Other questions are yes/no, provide a set of options, or require you to enter text.
- Questions marked with an asterisk (\*) require answers.
- Using the default answers results in a useful set of dashboards. If you’re not sure what to select, use the answer that’s preselected. Some questions do not have preselected answers. In those cases, CRM Analytics reminds you to make a selection. If you’re not happy with the result, you can delete the app and create it again.
- You control only parts of the app with wizard settings, such as the filters used in dashboards. We built the app to provide immediate value without much work on your part.
- Only some answers make sense given the question’s context. The answer pick-lists contain many fields, but only some make sense for your app. For example, it’s unlikely that you filter Accounts data by Photo URL, even though the Accounts object includes a Photo URL field.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important Fields that aren’t available to the Analytics Integration User aren’t visible in the wizard.