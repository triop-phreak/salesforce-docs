---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d12d4142e82e644ffc39a72e76570990e6a3f8854d824542235d1dcbc6a8bae0
title: Enable Lookup Auto-Completion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_enhanced_lookup_enable_autocomplete.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_enhanced_lookup_enable_autocomplete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 297396ad6e2a23a0258e2b9fc93580d99c292935bc7e54f8ba685284e57de737
description: Enable lookup auto-completion so users can select items from a dynamic list of matching, recently used records when editing a lookup field. It’s supported for account, contact, user, opportunity, and custom object lookups.
products:
  - Cross Cloud
release: "264"
---
# Enable Lookup Auto-Completion

Enable lookup auto-completion so users can select items from a dynamic list of matching, recently used records when editing a lookup field. It’s supported for account, contact, user, opportunity, and custom object lookups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5617e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5617e62 ">To enable lookup auto-completion:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5617e62 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5617e62 ">To use lookup auto-completion:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5617e62 ">Edit on the record that includes the lookup
              field</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Search Settings in the Quick Find box, then select **Search Settings**.
2. In the Search Settings area, select the object lookups for which you want to enable auto-completion. Currently, only account, contact, opportunity, user, and custom object lookups can use this feature.
3. Click **Save**.

#### See Also

- [Configure Lookup Search Results in Salesforce Classic](https://help.salesforce.com/s/articleView?id=ai.search_enhanced_lookup_configure.htm&release=264.0.0&type=5 "After you’ve defined lookup fields, configure your search settings. Enable enhanced lookups and lookup auto-completion, and start customizing your lookup filter fields.")