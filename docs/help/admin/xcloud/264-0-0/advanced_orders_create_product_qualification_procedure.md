---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d33110bdd12ea057cf8026b92db102bb8b1d231e2354c47e242d1b4915914f4
title: Create the Product Qualification Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_create_product_qualification_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_product_qualification_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b447814da17b30b1fc41eea7e7e4f78958ced0a4eb4a065260cb0f98aba25075
description: Create one qualification procedure and add the Product IOU Qualification step, which is the required step. Add any other qualification steps you need in the same procedure.
release: "264"
---
# Create the Product Qualification Procedure

Create one qualification procedure and add the Product IOU Qualification step, which is the required step. Add any other qualification steps you need in the same procedure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_editions_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a></p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, open **Qualification Procedures**.
2. Click **New**.
3. Enter a name and description.
4. Select **Product Qualification** as the type.
5. Select **MACZProductDiscoveryContext** as the Context Definition.
6. Open the procedure and add an **Evaluate Qualification** element.
7. Save and activate the procedure.