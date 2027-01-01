---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbb7690ed0631d1c217012344b2d4445bd35114c70455ef8a08eb4e2be8c93b5
title: Customize the Record Pages for Application Form Evaluations and Vetting Evaluations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_customize_record_pages_for_dynamic_assessments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_customize_record_pages_for_dynamic_assessments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1fd948fc0264f404a43b8dfd8fe3895612cac12c1332eba72a4fb4476ca2e46
description: Modify the Application Form Evaluation and the Vetting Evaluation record pages to give users access to action plans and assessments.
products:
  - Public Sector
release: "264"
---
# Customize the Record Pages for Application Form Evaluations and Vetting Evaluations

Modify the Application Form Evaluation and the Vetting Evaluation record pages to give users access to action plans and assessments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54252e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54252e60 ">To customize the Application Form Evaluation and the Vetting Evaluation record pages
              for Talent Recruitment Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54252e60 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Talent Recruitment Management Specialist Access</p>
            </td>

          </tr>
        </tbody>
      </table>

Here's how to customize a Vetting Evaluation record page.

1. From Setup, in the Quick Find box, enter App Builder, and then select **Lightning App Builder**.
2. Click **New**.
3. In the page creation wizard, select **Record Page**, and then click **Next**.
4. Enter a label for the record page.
5. Search for and select **Vetting Evaluation** as the object, and then click **Next**.
6. To create a page prepopulated with standard components, on the Clone Salesforce Default Page tab, select **Grouped View Default**, and then click **Done**.
7. Add the Assessments List Component to the record page.
    1. On the page canvas, select the Tabs component and, in the Tabs properties panel, click **Add Tab**.
    2. Select the new tab element and, in Tab Label, select **Assessments**.
    3. Click **Done**.
    4. Select the **Assessments** tab on the page canvas and drag **Assessment List** from the Components list to the Assessments tab.
8. Add the Action Plans List Component to the record page.
    1. On the page canvas, select the Tabs component and, in the Tabs properties panel, click **Add Tab**.
    2. Select the new tab element and, in Tab Label, select **Action Plans**.
    3. Click **Done**.
    4. Select the **Action Plans** tab on the page canvas and drag **Action Plan List** from the Components list to the Action Plans tab.
9. Save your changes and activate the page.
10. Similarly, add the Action Plans List Component to the Application Form Evaluation record page.

#### See Also

- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US)