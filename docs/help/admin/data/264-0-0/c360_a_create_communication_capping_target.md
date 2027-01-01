---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79654ac63c4750e907056d63e7ccc6462a9a0eb455a256df2f9e700d62ae7194
title: Create a Communication Capping Activation Target
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_communication_capping_target.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_communication_capping_target.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c23c6b462bbe310a33f775fa11e2595a5a5e5aea01cb496c2c63ba59f660632c
description: Create a governed target for which segment membership is prioritized and filtered during activation in Data Cloud. You can set a cap for Marketing Cloud Engagement, Microsoft Azure, and SFTP targets.
products:
  - Data 360
release: "264"
---
# Create a Communication Capping Activation Target

Create a governed target for which segment membership is prioritized and filtered during activation in Data Cloud. You can set a cap for Marketing Cloud Engagement, Microsoft Azure, and SFTP targets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d241034e57">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d241034e57 ">To create activation targets and use Communication
              Capping:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d241034e57 ">
              <p>One of these permission sets: </p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, click **Activation Targets**, and then click **New**.
2. Select the activation platform, and click **Next**.
3. Select **Communication Capping Activation Target,** and click **Next**.
4. Enter a name for the activation target, and an optional description.
5. Select a data space.
    
    The communication capping activation targets can be defined only on data spaces already associated with the communication capping instance.
6. For SFTP or Microsoft Azure, select the connector.
7. Click **Next**.
8. Enter the target details, and then click **Save**.

The communication capping activation targets are retrieved through metadata association and displayed in the Target Mapping tab on the Communication Capping page.

After creating the communication capping activation target, map it to parameters.