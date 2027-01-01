---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23dd51909b49a3dc37e06d90f6cdeda6adc87084e8817523f8c463443520a513
title: Enable Enhanced Lookups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_enhanced_lookup_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_enhanced_lookup_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01b756098a24bfc7f76abe6d9118ee0543f8eb61e194785d87e90a5d85a9641d
description: Enable enhanced lookups in Classic so users can sort, filter, and page through their results. Enhanced lookups are available only for specific objects.
products:
  - Cross Cloud
release: "264"
---
# Enable Enhanced Lookups

Enable enhanced lookups in Classic so users can sort, filter, and page through their results. Enhanced lookups are available only for specific objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32833e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32833e62 ">To enable enhanced lookups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32833e62 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

A custom object that’s associated with a custom tab is searchable by default, even if users don’t add the tab for display.

1. From Setup, enter Search Settings in the Quick Find box, then select **Search Settings**.
2. In the Lookup Settings area, select the objects for which you want to enable enhanced lookup functionality. If the option to enable enhanced lookup functionality isn’t there, then enhanced lookups aren’t available for the object.
3. Click **Save**.

After enabling enhanced lookups, specify which fields users can use to filter lookup search results. If you don't specify any fields, your users can't use filters in enhanced lookup dialogs. Enhanced lookups are available only for specific objects. Fields configured to use enhanced lookups don’t support single character searches (except for searches in Chinese, Japanese, Korean, and Thai) or wildcards at the beginning of search terms.

If you enable enhanced lookups in your org, it’s also enabled for the Visualforce pages you create. However, enhanced fields aren’t available for Salesforce sites. To change an enhanced lookup back to a regular lookup, disable the object as an enhanced lookup from your Lookup Settings.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_warning.png)

Warning If you change the owner of a record, the original owner may lose rights to see the record depending on the configuration. However, in Classic the original owner can still see the record in their recently viewed items in the lookup search results even if they don’t have rights. For sensitive data, turn off Salesforce Classic and use Lightning Experience instead.

#### See Also

- [Specify Lookup Search Filter Fields](https://help.salesforce.com/s/articleView?id=ai.search_enhanced_lookup_specify_filters.htm&release=264.0.0&type=5 "After enabling enhanced lookups, specify which fields users can use to filter lookup search results. If you don't specify any fields, your users can't use filters in enhanced lookup dialogs. Enhanced lookups are available only for specific objects.")
- [Searchable Fields by Object in Salesforce Classic](https://help.salesforce.com/s/articleView?id=ai.search_fields_cex.htm&release=264.0.0&type=5 "Your search results for a particular object depend on two factors: the type of search and the searchable fields for that object. Salesforce Classic has several search types—sidebar, advanced, global, and lookup.— Each type searches a unique set of fields for each object. Learn which search types and searchable fields are available for a given object.")
- [Standard and Enhanced Lookups in Salesforce Classic](https://help.salesforce.com/s/articleView?id=ai.search_lookupdialog.htm&release=264.0.0&type=5 "Salesforce objects often include lookup fields that allow you to associate two records together in a relationship. For example, a contact record includes an Account lookup field that associates the contact with its account. Lookup fields appear with the search icon on record edit pages. Clicking the icon opens a lookup search dialog that allows you to search for the record that you want to associate with the record you’re editing. There are two main types of lookups: standard and enhanced.")
- [Turn Off Salesforce Classic for Your Org](https://help.salesforce.com/s/articleView?language=en_US&id=sf.lex_turn_off_classic.htm&type=5)