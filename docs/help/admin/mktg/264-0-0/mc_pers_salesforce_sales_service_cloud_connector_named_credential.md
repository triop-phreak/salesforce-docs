---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2571f59a97a1dc63cfb8ffa1d37b070ffc03c0395dbcf01e945bc5c2a43a3c62
title: Create a Named Credential for Personalization Experiences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_salesforce_sales_service_cloud_connector_named_credential.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_sales_service_cloud_connector_named_credential.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a6967267ba6e38288e3d0702105654b7664fd78e124da194e6130f263320000
description: Create a named credential to establish a trusted connection between Salesforce CRM and Marketing Cloud Personalization.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Create a Named Credential for Personalization Experiences

Create a named credential to establish a trusted connection between Salesforce CRM and Marketing Cloud Personalization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Premium edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57453e54">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e54 ">To create named credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e54 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)

Note If you already have an existing Personalization named credential, you don’t need to create another. However, to use the existing credential, ensure that:

- The API token you are using is not dataset restricted. Personalization doesn’t currently support restricting API tokens to specific datasets for the Personalization for Sales and Service Cloud managed package.
- You update the URL field with the most recent Gears URL.

To create a named credential for Personalization experiences:

1. From Setup, enter Named Credentials in the Quick Find box, then select **Named Credentials**.
2. Click **Named Credentials**.
3. From the dropdown menu in the upper right of the Named Credentials tab, select **New Legacy**.
4. Complete the fields using the information in this table.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:83.33333333333334%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57453e139">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57453e142">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e139 ">Label</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e142 ">
                  <code>Interaction_Studio_Creds</code>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e139 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e142 ">
                  <code>Interaction_Studio_Creds</code>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e139 ">URL</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e142 ">
                  <p>Use the base URL of your Personalization account, such as
                    https://&lt;companyname&gt;.evergage.com. You can find it by selecting <span class="menucascade"><strong class="uicontrol">Gears</strong> | <strong class="uicontrol">Gears</strong></span> and viewing the URL in the address bar of your
                    browser.</p>
                  <p style="margin-bottom:0;">If your instance isn’t us-1, you must include your
                    instance in the URL string.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" headers="d57453e139 d57453e142 ">Authentication:</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e139 ">Certificate</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e142 ">Leave this field blank.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e139 ">Identity Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e142 ">Select <strong class="uicontrol">Named Principal</strong>.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e139 ">Authentication Protocol</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e142 ">Select <strong class="uicontrol">Password Authentication</strong>.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e139 ">Username</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e142 ">Paste the API key ID that you copied.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e139 ">Password</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e142 ">Paste the API key secret that you copied.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" headers="d57453e139 d57453e142 ">Callout
                  Options:</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e139 ">Generate Authorization Header</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e142 ">Select this option.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e139 ">Allow Merge Fields in HTTP Header</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e142 ">Don’t select this option. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e139 ">Allow Merge Fields in HTTP Body</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e142 ">Don’t select this option.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e139 ">Outbound Network Connection</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57453e142 ">Leave the field blank.</td>

              </tr>
            </tbody>
          </table>
5. Click **Save**.