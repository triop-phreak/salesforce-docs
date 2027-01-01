---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7a4fa2d095247e4bbdf52bcc287cb057dabb37813e46a4b7b70b2fefd831f88
title: Customize Integrations for Enhanced Functionality
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/customize_integration_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.customize_integration_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6b10bad9198c8644151770545dfc6d5f639febb01a7cc460a523d9e01e9e725
description: Customize the prebuilt MuleSoft Direct integration apps to meet your business needs. Download the assets and its dependent assets in separate Java Archive (JAR) files, and modify them as needed. Then, deploy the updated JAR files on Anypoint Platform by replacing the existing files to apply the changes in your org.
products:
  - Industry Solutions
  - MuleSoft
release: "264"
---
# Customize Integrations for Enhanced Functionality

Customize the prebuilt MuleSoft Direct integration apps to meet your business needs. Download the assets and its dependent assets in separate Java Archive (JAR) files, and modify them as needed. Then, deploy the updated JAR files on Anypoint Platform by replacing the existing files to apply the changes in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2451e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2451e54 ">To download integration assets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2451e54 ">
              <p style="margin-bottom:0;">Salesforce Administrator profile</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2451e54 ">To deploy JAR files on Anypoint Platform:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2451e54 ">
              <p>MuleSoft Administrator profile</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Business Group with Access to
                Anypoint Platform</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **MuleSoft Direct**.
2. On the MuleSoft Direct Setup page, in the Available Assets section, from the list of available integrations, go to the integration that you want to customize, and then click the download arrow.
3. Select the asset and any required dependent assets, and then click **Download**.
    
    The integration apps are downloaded as separate .jar files.
4. Modify the .jar files, and deploy them on Anypoint Platform.
    
    See [Deploy to CloudHub](https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub)