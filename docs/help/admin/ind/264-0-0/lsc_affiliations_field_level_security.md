---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adb66e7f055bc115cb625c39f2fa3cdad3e27ff2be21fd2791307d7093d90a9e
title: Field-Level Security for Affiliations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_affiliations_field_level_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_field_level_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e012c3e2941de1223c9cdcdad61cfa666a8940f3ff47b70d5a1a1c76a4feac02
description: To manage affiliations, users need access to certain fields that aren’t available to them by default.
products:
  - Life Sciences
release: "264"
---
# Field-Level Security for Affiliations

To manage affiliations, users need access to certain fields that aren’t available to them by default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

You must manually grant your users access to these fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26315e67">Object</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26315e70">Field</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d26315e67 ">Provider Affiliation</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26315e70 ">Account Name</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26315e70 ">Related Account Name</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26315e70 ">Account Person Account</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26315e70 ">Related Account Person Account</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d26315e67 ">Healthcare Provider</td>

          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d26315e70 ">Primary Provider</td>

        </tr>
      </tbody>
    </table>

See [Set Field-Level Security for a Field on All Profiles](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&type=5&language=en_US).