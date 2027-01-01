---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44d189bc4dfe60d24329ab5dfa202b91f58573fb6aa6dfcacc178aee9d3eb8d0
title: Create Your Own Energy and Utilities Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_datacloud_datakit_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_datacloud_datakit_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac5e5616349116bde2bd9027481df685f76ebde4840d8becfaa7016d77e30dc6
description: Create your own data kit to test your configurations in a development org or if the predefined Energy and Utilities data kit doesn't meet your needs. For example, create a data kit and add add calculated insights that aggregate metrics that your company uses in its operations.
products:
  - Energy and Utilities
release: "264"
---
# Create Your Own Energy and Utilities Data Kit

Create your own data kit to test your configurations in a development org or if the predefined Energy and Utilities data kit doesn't meet your needs. For example, create a data kit and add add calculated insights that aggregate metrics that your company uses in its operations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16385e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16385e69 ">To use <span>Data 360</span> for Energy and Utilities Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16385e69 ">
              <p>Salesforce org: Energy and Utilities Cloud Features</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><span>Data 360</span> org: Data Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you create a data kit, make sure that you create the calculated insights.

1. Go to Data 360 Setup.
2. In Tools, click **Data Kits**.
3. Click **New**.
4. Name the data kit, and if necessary, add a description.
5. Save your changes.
6. Add data model objects to your data kit.
    1. In the Data Models section, click **Add**.
    2. Select the data model objects to be added to the data kit, and save your changes.
7. Add calculated insights to your data kit.
    1. To add calculated insights, in the Calculated Insights section, click **Add**.
    2. Select the calculated insights to be added to the data kit, and save your changes.
8. Add other items as necessary.
9. Publish your data kit as package.
    1. After you add all items, click **Publish**.
    2. Click **Open Package Manager.**
    3. Click **New**.
    4. Enter a package name.
    5. Select a language.
    6. If needed, specify the other details.
    7. Save your changes.
        
        Your data kit is created.

You can deploy this data kit as a package to any target org.