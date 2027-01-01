---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78c925f34f6ea6d015af208686a27f53a7a53b3ca4ec01b6b2a3bb5b994d782c
title: Revenue Standard Tax Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_upgrade_billing_standard_tax_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_billing_standard_tax_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9e5782709138996cbfa83fd4b7d8a8fee6ace940ca43183e38bc66cc3b8d3a5
description: If you configured the standard tax engine before Summer ’26, complete this task after your org upgrade.
products:
  - Revenue Cloud
release: "264"
---
# Revenue Standard Tax Engine

If you configured the standard tax engine before Summer ’26, complete this task after your org upgrade.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48377e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48377e73 ">To configure tax rates and Billing settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48377e73 ">
              <p style="margin-bottom:0;">Billing Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Deactivate the Revenue Standard Tax Entries decision table.
2. Delete the decision table.
3. Either turn the Billing toggle off and back on, or create a new decision table as required.
4. Refresh the decision table.
5. Verify your tax rates and decision table configuration.

#### See Also

- [Revenue Standard Tax Engine](https://help.salesforce.com/s/articleView?id=ind.billing_standard_tax_rate.htm&type=5&language=en_US)