---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09ea55b89c382af33b0ea3e68ec23198bfc621fdfcd3a6ebc417962698803857
title: Post Upgrade Steps for Trade Promotion Management Winter ’23
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_upgrade_field_dependencies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_upgrade_field_dependencies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc319029763b8b27e1b11a46c426ae075a338c6f05e09819a55f307885c19d82
description: To ensure that all validations are performed, verify and update the field dependencies when you upgrade your managed package to Winter ’23.
products:
  - Consumer Goods
release: "264"
---
# Post Upgrade Steps for Trade Promotion Management Winter ’23

To ensure that all validations are performed, verify and update the field dependencies when you upgrade your managed package to Winter ’23.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, open the Object Manager, and then find and select **Condition Search Rule**.
2. Click **Fields & Relationships**, and then find and select **Condition Anchor**.
3. In the Field Dependencies section:
    1. For Account Dimension, click **Edit**, and then ensure that these values are selected as Included Values:
        
        - Account\_Product: Exact, Bottom\_Up
        - Account: Exact, Bottom\_Up
        - Product: Not\_Relevant
    2. For Product Dimension, click **Edit**, and then ensure that these values are selected as Included Values:
        
        - Account\_Product: Exact, Bottom\_Up
        - Account: Not\_Relevant
        - Product: Exact, Bottom\_Up
4. Save your changes.