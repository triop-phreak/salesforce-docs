---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8a8308e1df002a114bd6c59ac91d2f88acfb3b3dacc0559aff0c8a63aeb1a3c
title: Define an External Data Source for Salesforce Connect–Salesforce Archive
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_external_data_define.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_external_data_define.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c279c3349dab4475e8d6503243f9486da26c29f2748a195bf2d2a8c88d56f9a
description: Give users access to the data in your Salesforce Archive data store.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Define an External Data Source for Salesforce Connect–Salesforce Archive

Give users access to the data in your Salesforce Archive data store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Salesforce Archive license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d210651e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210651e66 ">To create and edit external data sources:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210651e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To define your Salesforce Archive data store as an external data source:

1. From Setup, in the Quick Find box, enter External Data Sources, and then select **External Data Sources**.
2. Click **New External Data Source**, or click **Edit** to modify an existing external data source.
3. Complete the fields.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210651e137">FIELD</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210651e140">DESCRIPTION</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d210651e137 ">
                  <samp class="parmname">External Data Source</samp>
                </td>

                <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d210651e140 ">A user-friendly name for the external data source. The label is displayed in the
                  Salesforce user interface, such as in list views.</td>

              </tr>
              <tr class="">
                <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d210651e137 ">
                  <samp class="parmname">Name</samp>
                </td>

                <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d210651e140 ">
                  <p>A unique identifier that’s used to refer to this external data source definition
                    through the API. This field auto-populates after you enter an <samp class="parmname">External Data
                      Source</samp> value.</p>
                  <p style="margin-bottom:0;">The name can contain only underscores and alphanumeric characters. It must be unique,
                    begin with a letter, not include spaces, not end with an underscore, and not contain two
                    consecutive underscores.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d210651e137 ">
                  <samp class="parmname">Type</samp>
                </td>

                <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d210651e140 ">Select <strong class="uicontrol">Privacy Center or Archive Data Store</strong>.</td>

              </tr>
              <tr class="">
                <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d210651e137 ">
                  <samp class="parmname">Data Store Type</samp>
                </td>

                <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d210651e140 ">Select <strong class="uicontrol">Salesforce Archive Store</strong>.</td>

              </tr>
            </tbody>
          </table>
4. Click **Save**.