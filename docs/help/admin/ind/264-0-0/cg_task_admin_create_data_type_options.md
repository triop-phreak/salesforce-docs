---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f58ee3a50a6f54b07b979a3b66a31bcd82e1f39a6ae322b4b32c0c77bd34fedd
title: Create a Data Type for Visit Questions (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_data_type_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_data_type_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c59362b733704bfcb8b505e33720590b7beaf4a9300783c1a95e4e8f62a32a4
description: Define data type and the data type options that sales reps can choose as the answer for a question during a visit.
products:
  - Consumer Goods
release: "264"
---
# Create a Data Type for Visit Questions (Enhanced Model)

Define data type and the data type options that sales reps can choose as the answer for a question during a visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13848e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e63 ">To create data type and data type options:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e63 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Data Types**.
2. On the Data Types detail page, click **New**.
3. To specify your answer’s format, select a data type:
    
    - Toggle (for picklist)
    - Date
    - Decimal
    - String
4. Provide these details.
    
    Some of the fields appear based on the selected data type.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13848e154">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13848e157">Description</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13848e160">Data Type</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e154 ">Data Type Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e157 ">Unique name of the data type. Use the prefix <code>Dom</code> when specifying the name of a data type. For example, <code>DomCompetitorFridge</code>.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e160 ">Toggle, Date, Decimal, String</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e154 ">Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e157 ">Describes the sales organization to which the data type belongs.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e160 ">Toggle, Date, Decimal, String</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e154 ">Data Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e157 ">Indicates the selected data type.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e160 ">Toggle, Date, Decimal, String</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e154 ">Long Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e157 ">Long name of the data type option, defined based on the business need.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e160 ">Toggle, Date, Decimal, String</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e154 ">Append Empty Item</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e157 ">Select to allow blank as a valid value or response option in a survey
                  picklist.</td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e160 ">Toggle</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e154 ">Default Value</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e157 ">
                  <p>Indicates the default value of the data type. The value in this field is
                    set as the default answer to the question for next visit on the Salesforce org.
                  </p>
                  <p style="margin-bottom:0;">Default Value configuration is available only in the Consumer Goods Cloud
                    desktop app, and can’t be configured for the Consumer Goods Cloud offline
                    mobile app.</p>
                </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e160 ">Date, Decimal, String</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e154 ">Data Length</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e157 ">
                  <p>Length of data that can be entered for the data type.</p>
                  <p style="margin-bottom:0;">Data type length
                    configuration is available only in the Consumer Goods Cloud desktop app, and
                    can’t be configured for the Consumer Goods Cloud offline mobile
                    app.</p>
                </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e160 ">Decimal, String</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e154 ">Data Length Decimal Places</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e157 ">
                  <p>Number of decimal places in a Decimal data type can have. For example, 0
                    for integer type of data.</p>
                  <p>In the Consumer Goods Cloud desktop app, an error is
                    shown if a user enters more decimal places than are allowed.</p>
                  <p style="margin-bottom:0;">In the
                    Consumer Goods Cloud mobile app, decimal places are automatically adjusted to
                    the allowed limit.</p>
                </td>

                <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e160 ">Decimal</td>

              </tr>
            </tbody>
          </table>
5. Save the changes.
6. For the Toggle data type, define options to record the response to a question or survey:
    
    1. Open a toggle data type, and click **Related Tab** | **Data Type Options**.
    2. Click **New**.
    3. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13848e339">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13848e342">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d13848e339 d13848e342 ">
                  <strong>Identification</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e339 ">Data Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e342 ">Name of the data type option, auto-populated with the name of the
                  parent data type.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e339 ">Code</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e342 ">Unique identity of the data type option.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e339 ">Validation Code</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e342 ">Stores additional value for implementing custom validations. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e339 ">Default Item</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e342 ">Default value of the data type option.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e339 ">Sort</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e342 ">Determines the order in which options appear in the toggle when you
                  enter the response for the questions or product survey.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e339 ">ImageId</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e342 ">Specifies the image ID for the data type option. You can use the image
                  ID, for example, to reference the image to be uploaded in Modeler.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d13848e339 d13848e342 ">
                  <strong>Description</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e339 ">Description Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e342 ">Description of the data type option in the languages configured for the
                  sales org.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e339 ">Short Description Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13848e342 ">Short description of a data type option in the languages configured for
                  the sales org.</td>

              </tr>
            </tbody>
          </table>