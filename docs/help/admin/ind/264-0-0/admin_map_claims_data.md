---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdd492fef4b5a46315c2937e40a8bd62b5dc0366933f8de7d79c9633d3cc9276
title: Map Claims Data to Your Source System (Managed Package Feature)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_map_claims_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_map_claims_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97a02d1a5116ed91fb3388698d79714fc39ea5d8c3c5acfcba23abdf823820c3
description: Customize your external objects so that the right claims data from your source system shows up in Health Cloud.
products:
  - Health
release: "264"
---
# Map Claims Data to Your Source System (Managed Package Feature)

Customize your external objects so that the right claims data from your source system shows up in Health Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter External Objects, and then select **External Objects**.
2. Click **Edit** next to one of the Claims objects and make sure it’s mapped to the correct external table.
3. Save your changes.
4. Select the name of each external Claims object, and then click **Edit** next to each of its custom fields to map to the correct external column in the source system.
5. Add any additional custom fields you need, mapping them to fields in your source system.
6. Save your changes.