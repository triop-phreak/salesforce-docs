---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc5091aba4f18f623749e401b84cb17164aa1a0baac9b0118fa8eedd413182b2
title: Create a Service Case Record Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_create_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_create_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e97b512d8624d01a1ce98e866922f2a2b9a5121abc2100b4f14f2bb60e2dc1a9
description: Add a health-specific record type to your service case object to store the data that your flow generates.
products:
  - Health
release: "264"
---
# Create a Service Case Record Type

Add a health-specific record type to your service case object to store the data that your flow generates.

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

1. From the object management settings for cases, go to Record Types and click **New**.
2. To use an existing record type, select a value from the Existing Record Type picklist.
    
    To use the default record type, select **Master**.
3. For **Record Type Label**, enter Service Case.
4. The Record Type Name field is autopopulated. Keep it as is.
5. For **Support Process**, select Healthcare.
6. Provide a description of the record type and select **Active** to put it to work.
7. Select **Make Available** to assign the record type to profiles, and click **Next**.
8. In Apply one layout to all profiles, select the page layout where you want to add the record type. For example, Case Layout.
9. Save your changes.