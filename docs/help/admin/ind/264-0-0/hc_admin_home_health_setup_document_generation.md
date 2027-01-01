---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 153839af5ea4c95488ea476e6365a714d8c3b1b453a4fc77f139569582d17b05
title: Set Up Document Generation for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_setup_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_setup_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f0f9dbdb37acc03de0ddfd6c11e4e76da120a294a72e0f7628d19f90ee408fd
description: Set up the document generation capabilities so that your care coordinators and schedulers can easily handle the budget documents for home visits.
products:
  - Health
release: "264"
---
# Set Up Document Generation for Home Health

Set up the document generation capabilities so that your care coordinators and schedulers can easily handle the budget documents for home visits.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20425e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20425e62 ">To set up Document Generation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20425e62 ">
              <p>DocGen Designer</p>
              <p>or</p>
              <p style="margin-bottom:0;">DocGen User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Enable Document Generation.
    1. From Setup, in the Quick Find box, enter Document Generation, and then select **General Settings**.
    2. Turn on Document Templates Export.
    3. Turn on Design Document Templates in Salesforce.
2. [Create a Document Generation Setting record](https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_document_generation_setting_for_docgen_winter25.htm&type=5&language=en_US) if your org doesn't already have a record.
    1. From Setup, in the Quick Find box, enter Document Generation, and then select **Document Generation Settings**.
    2. Click **New**.
    3. Enter a label and API name for the setting record.
    4. Enter DocgenDocumentTemplateLibrary as the document template library name.
    5. Set **PDF** as the preview type.
    6. Turn on Enable Server-Side Document Generation, Enable Batch Document Generation, and Enable InProgress DocGen Request Time Out.
    7. Click **Create**.

#### See Also

- [_Salesforce Help_: Manage Quoting and Budgeting of Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_budget_quote.htm&type=5&language=en_US)
- [_Salesforce Help_: Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_document_generation_overview_389381.htm&type=5&language=en_US)