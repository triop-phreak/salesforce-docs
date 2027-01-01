---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c851669be4e475f201c8e59ae0dd0a46a5b33f245421f806f61655dd96e76468
title: Configure Picklist Values for Integrated Application
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_bm_ia_configure_picklist_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_bm_ia_configure_picklist_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a825197d1a02a947af1e50da391e85341b9ae230b6c9c8d38f4a764073ea8935
description: Some picklist fields on the Integrated Application objects don't have predefined values. Review the fields and add the required values.
products:
  - Public Sector
release: "264"
---
# Configure Picklist Values for Integrated Application

Some picklist fields on the Integrated Application objects don't have predefined values. Review the fields and add the required values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45173e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45173e60 ">To create picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45173e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Add picklist values for these fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45173e96">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45173e99">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45173e102">Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d45173e96 ">Party Profile</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d45173e99 ">Gender</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d45173e102 ">Male, Female, Prefer not to say</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d45173e99 ">Citizenship</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d45173e102 ">US</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d45173e99 ">Preferred Communication Method</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d45173e102 ">Phone, Mail, Email, Text</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d45173e99 ">Ethnicity</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d45173e102 ">African / Black, East Asian, South Asian, White / Caucasian, Other</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d45173e99 ">Nationality</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d45173e102 ">American, Australian, British, French, German, Indian</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d45173e96 ">Party Financial Asset</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d45173e99 ">Type</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d45173e102 ">Cash Equivalents, Mutual Funds, Real Estate, Equities</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d45173e96 ">Applicant</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d45173e99 ">Role</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d45173e102 ">Primary, Mother, Father, Son, Daughter</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d45173e96 ">Application Form</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d45173e99 ">Stage</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d45173e102 ">Submitted</td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for an object, go to **Fields & Relationships**.
2. Select the picklist field that you want to update.
3. Select the record of the applicant to assess.
4. In the Values section, click **New**.
5. In the text box, on separate lines, enter the values that you want to add.
6. Save your changes.