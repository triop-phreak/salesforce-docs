---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be368bf91a322422f661cb55ad819e947e51a99062822d210a4ff4afce29a270
title: Create a B2C Commerce Activation Target
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_commerce_activation_target.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_commerce_activation_target.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29d3c67826a31506219e2a7aa374e3a18f4f41b3224a3006a7b816ec2914a9a5
description: To publish segments to Commerce Cloud, create an activation target in Data 360.
products:
  - Data 360
release: "264"
---
# Create a B2C Commerce Activation Target

To publish segments to Commerce Cloud, create an activation target in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d246186e69">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d246186e69 ">To create an activation target</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d246186e69 ">
              <p>One of these permission sets: </p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. On the Activation Targets tab, click **New**.
2. Select **B2C Commerce**, and click **Next**.
3. Enter a name and an optional description.
    1. Select the data space that you want to associate your activation target with.
    2. Select the connector.
        
        The selected data space determines the available connectors.
    3. Click **Save**.

Your Commerce Cloud activation target is created.