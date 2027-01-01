---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39334fed49001a3cd5b2f2fd8e7330b5d601075ffb5452ea8755b0dc60bda84d
title: Customize Explicit Search Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_manager_customize_explicit_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_manager_customize_explicit_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10453592fb2a9c363a04aec801cd4f2274b6cce5a3923e51a0bb2f0ab344704c
description: In Einstein Search, you can define explicit search filters that narrow the results based on certain criteria. To further tailor the search experience for specific users, you can customize a default explicit search filter based on a profile for an object. For example, you can customize the search filters that are available for the Contacts object specifically for the Contract Manager profile.
products:
  - Cross Cloud
release: "264"
---
# Customize Explicit Search Filters

In Einstein Search, you can define explicit search filters that narrow the results based on certain criteria. To further tailor the search experience for specific users, you can customize a default explicit search filter based on a profile for an object. For example, you can customize the search filters that are available for the Contacts object specifically for the Contract Manager profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Einstein Search in Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40431e34">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40431e34 ">To customize filters:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40431e34 ">Customize Application AND View Setup</td>
          </tr>
        </tbody>
      </table>

You can define the default explicit search filters using the Search Layout settings. To override a default explicit filter for a specific profile, use Search Manager. 

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note If you created customized search filters for the Knowledge object prior to the Winter '25 release using the Search Layout settings, you must reconfigure your customizations using Search Manager. Customizations created before Winter '25 revert to the default filters.

1. From Setup, in the Quick Find box, enter Search Manager, and then select **Query Configurations**.
2. In the Name column, select the filter configuration that you want to customize.
3. On the Filters tab, move fields between Available Fields and Selected Fields.
4. Save your changes.
5. Add the filters to your site.
    - To apply the customized explicit filters for LWR Sites, use Experience Builder.
    - To add the filters to the Knowledge sidebar, use Lightning App Builder.