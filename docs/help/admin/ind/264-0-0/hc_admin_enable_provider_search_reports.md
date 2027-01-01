---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 948718d61dc4407d3036bdce3304c3c70734c716df7a74e6dca109feb0889bd9
title: Enable Users to Generate a Report of Provider Search Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_enable_provider_search_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_enable_provider_search_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8638c39cbeedb37bcba5313b6fc122de8bf075f784312a6126e6335430613049
description: Upload a provider search report template, create a Document Generation Setting, and enable the action bar so that users can generate a report of provider search results.
products:
  - Health
release: "264"
---
# Enable Users to Generate a Report of Provider Search Results

Upload a provider search report template, create a Document Generation Setting, and enable the action bar so that users can generate a report of provider search results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d214923e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d214923e66 ">To create document templates and generate documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d214923e66 ">DocGen Designer permission set license</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important These steps apply to Provider Search and Legacy Provider Search. If you use Provider Search with Criteria-Based Search and Filter, see [Configure Provider Search with Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_search_criteria_based.htm&release=264.0.0&type=5 "By using Provider Search with Criteria-Based Search and Filter, you can configure custom search criteria, search result filters, and the search result display. You can also customize search result actions. Users can search across a richer set of data and then copy records, create a report, and initiate a referral flow directly from search results.").

Before you enable users to generate provider search reports:

- Set up Document Generation in Health Cloud. Follow the post-install steps for Omnistudio and create the permission sets for document generation. When you create a Document Generation Setting record, enter the values as directed in step 2 below. For details, see [Post-Install Steps for Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_post_install_steps_for_foundation_document_generation__389397.htm&language=en_US).
- Create a document template. To learn how to create a template, see [OmniStudio Document Generation Document Templates](https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_document_templates_392430.htm&language=en_US).

Here’s a sample template that you can use.

| Provider Name | Specialty | Sub Specialty | National Provider Identifier | Provider Type | Operating Hours | Facility Name | Facility Street | Facility City | Facility State | Facility Postal Code | Facility Country |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| {{#ProviderSearchReport}}{{#record}}{{ProviderName}} | {{Specialty}} | {{SubSpecialty}} | {{NationalProviderIdentifier}} | {{ProviderType}} | {{OperatingHours}} | {{FacilityName}} | {{FacilityStreet}} | {{FacilityCity}} | {{FacilityState}} | {{FacilityPostalCode}} | {{FacilityCountry}} {{/record}}{{/ProviderSearchReport}} |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Provider search report generation isn’t available for guest users and Community users.

1. Upload and share the provider search report template with users.
    
    For non-English users, make sure the template name is appended with the language code. For example, name a template for French users as fr\_ProviderReportTemplate.
    
    1. From the App Launcher, find and select **Files**.
    2. Click **Upload Files** and select the provider search report template you created.
    3. Click **Done** when the upload completes.
    4. Locate the template you uploaded and click ![Down arrow icon for list view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/list_view_down_arrow_lex.png), then select **Share**.
    5. Search for and select users who can access the template. For users who also generate reports, select **Collaborator**.
    6. Click **Share**.
2. Create a Document Generation Setting record. If you already have one, verify the values match the values in the table. Otherwise, skip this step.
    
    1. From Setup, in the Quick Find box, enter Document Generation Settings, and then select **Document Generation Settings**.
    2. Click **New**, enter these values, then click **Create**.
    
    | Field | Value |
    | --- | --- |
    | Label | Specify a value such as DocGen |
    | API Name | Defaults to Label value |
    | Document Template Library Name | DocgenDocumentTemplateLibrary (default) |
    | Generation Mechanism | Server-Side |
    | Preview Type | PDF |
    | ServerSide Docgen Enabled | Check |
    
    You can only create one Document Generation Setting record.
3. Add the provider search report template name in Lightning App Builder and enable the Action bar.
    1. In Lightning App Builder, open the page where you added the provider search component.
    2. In the Properties pane, select **Show action bar**.
        
        The **Action** dropdown(![Action dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/action_dropdown.png)) in the provider search component includes the **Generate Report** option.
    3. In the Properties pane, in the **Provider Search Report Template** field, enter the name of the provider search report template you uploaded.
    4. Save your work.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note If you cannot generate reports for users with custom profiles in your org, edit the profiles to update the field level security settings for the Document Generation Process object. Verify the profile has read access to the Request Text and Token Data fields.

Users can now select the relevant providers from search results and generate a provider search report.

#### See Also

- [_Salesforce Help_: Document Generation in Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_create_documents_with_document_generation.htm&release=264.0.0&type=5 "With Document Generation, you can generate intake forms, contracts, reports, non-disclosure agreements, and more.")
- [_Salesforce Help_: Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_document_generation_overview_389381.htm&language=en_US)