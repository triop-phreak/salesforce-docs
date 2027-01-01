---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ff92199720314c2a8047b829763acc4dd61c8f76fed7a6a39c9dca621c8bcce
title: Create Occasion Email Attribute Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/vaccine_packages_setup_email_attribute_mappings_hv.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.vaccine_packages_setup_email_attribute_mappings_hv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d56194df2c67383b2cd21c0d3b4e0f94a7d82a2a00d83f949bfc85d8a4cb9c64
description: You can use Occasion Email Attribute Mappings to map the fields that you want to include in the Marketing Cloud Engagement send definition and to pass the field attributes into the email messages.
products:
  - Salesforce Platform
release: "264"
---
# Create Occasion Email Attribute Mappings

You can use Occasion Email Attribute Mappings to map the fields that you want to include in the Marketing Cloud Engagement send definition and to pass the field attributes into the email messages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Map Field Definitions">
          <caption>Map Field Definitions</caption>
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5834e68">Field</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5834e71">Definition</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5834e68 ">Occasion Email Attribute Mapping Name</td>

              <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d5834e71 ">The name of the mapping record</td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5834e68 ">Occasion Email Mapping</td>

              <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d5834e71 ">The parent record ID of this Email Attribute Mapping</td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5834e68 ">Marketing Cloud Attribute Name</td>

              <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d5834e71 ">
                <ul>
                  <li>Attribute name in Engagement to which the field is mapped </li>

                  <li>Name of the Merge Variable within the Engagement template </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5834e68 ">Salesforce Field API Name</td>

              <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d5834e71 ">The Health Verification Object Field API name to be mapped</td>

            </tr>
          </tbody>
        </table>

Classic Email templates don’t support dynamic variables. You must configure dynamic variables in Engagement.

To create Occasion Email Attribute Mappings, complete these steps.

1. Set up Classic Email Templates.
2. Edit the header, body, or footer as needed, and save your changes
    
    To learn how to set up and edit Classic Email Templates, see [Email Templates in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.admin_emailtemplates.htm&type=5&language=en_US).
3. After you edit the email templates, from the Occasion Email Mapping record, click **Refresh**.