---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b744e5fb24e5882cee3cae8837cee546659872b86056b5c48944314755d15e4
title: Create a Communication Capping Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_configure_communication_capping.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_configure_communication_capping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5389c5cba7caca5e17c954959769ff2bb552c54549e64647ef45b08fbb58cff
description: Create the communication capping configuration and associate it with a data space in Data Cloud. You can apply it to either all configured parameters or a specific subset. Each organization is limited to one active communication capping configuration.
products:
  - Data 360
release: "264"
---
# Create a Communication Capping Configuration

Create the communication capping configuration and associate it with a data space in Data Cloud. You can apply it to either all configured parameters or a specific subset. Each organization is limited to one active communication capping configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d162869e58">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162869e58 ">To use Communication Capping:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162869e58 ">
              <p>One of these permission sets:</p><a name="c360_a_configure_communication_capping__ul_jjg_cpm_d2c"><!-- --></a>
              <ul id="c360_a_configure_communication_capping__ul_jjg_cpm_d2c">
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, click **Communication Capping**, and then click **New**.
2. Select the parameters for which you want to create the capping rules.
3. Select one or more data spaces to which the communication capping instance has been applied.
4. Enter a name and an optional description for the communication capping.
5. Click **Save**.

After creating communication capping configuration, create the capping rules.