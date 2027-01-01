---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a049c4710b3e629814f6376661c59206e0ac2b5fb8b873f573b7edead794d06
title: Create Custom Metadata Type for Equifax Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_create_custom_metadata_type_for_equifax_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_create_custom_metadata_type_for_equifax_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38d0ef9f3d36675e56a4939e2da6c4692371293057ba793d9adfbe6498202c4d
description: Create a custom metadata type, which defines the form of the application metadata. Store and manage key configuration parameters for the Equifax integration using a custom metadata type.
products:
  - Financial Services
release: "264"
---
# Create Custom Metadata Type for Equifax Integration

Create a custom metadata type, which defines the form of the application metadata. Store and manage key configuration parameters for the Equifax integration using a custom metadata type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111835e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111835e72 ">To create or edit custom metadata types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111835e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you begin, get the equifax credentials from your Equifax support team.

1. From Setup, in the Quick Find box, enter Custom Metadata Types and then select **Custom Metadata Types.**
2. On the All Custom Metadata Types page, click **New Custom Metadata Type**.
3. Enter the label as: equifaxUSConsumerCreditReport.
4. Add the plural label.
5. Save your changes.
6. Create custom text fields of length 16 for: memberNumber, ModelIdentifier, pdfComboIndicator, and securityCode.
7. Click **Manage equifaxUSConsumerCreditReport**.
8. Click **New**.
9. Enter the label as: equifaxUSConsumerCreditReport.
10. Enter the memberNumber, securityCode, and other details provided by the Equifax support team.
11. If you want the report in PDF, enter Y in the **pdfComboIndicator** field. If not, enter N.
12. Based on your use case, enter the value for **Model Identifier**.
13. Save your changes.