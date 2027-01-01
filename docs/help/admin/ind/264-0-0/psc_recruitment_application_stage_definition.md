---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bf0aeb87c49d5623447958205e9f71ca93462d6e026b09cd2c5f7f6459bd128
title: Create an Application Stage Definition and Application Render Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_application_stage_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_application_stage_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 075184cfdcf4ff2ab60448517c60ff4b31ba141daaa048e390111a3e7f4142dc
description: Define a form section by creating an application stage definition. Create the application render methods for the editable and read-only views of the section.
products:
  - Public Sector
release: "264"
---
# Create an Application Stage Definition and Application Render Methods

Define a form section by creating an application stage definition. Create the application render methods for the editable and read-only views of the section.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48859e48">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48859e48 ">To create application stage definition and application render methods:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48859e48 ">Form Framework Manager</td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Application Stage Definitions**.
2. Click **New**.
3. Enter a name and description for the form section.
4. Select **Form Framework** as the type.
5. In Edit Type Application Render Method, click, and then search for and select an existing application render method, or select **New Application Render Method**. For a new application render method, specify these details.
    1. Enter a name and description for the edit type render method.
    2. In Method Record, search for and select the Omniscript for the section.
    3. Select **Omniscript** as the method type.
    4. Select **Form Framework** as the usage type.
    5. Save your changes.
6. In View Type Application Render Method, click, and then search for and select an existing application render method, or select **New Application Render Method**. For a new application render method, specify these details.
    1. Enter a name and description for the view type render method.
    2. In Method Record, select **Omni UI Card** as the record type, and then search for and select the Flexcard for the section.
    3. Select **Flexcard** as the method type.
    4. Select **Form Framework** as the usage type.
    5. Save your changes
7. Save the application stage definition.