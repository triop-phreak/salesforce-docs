---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3163ed9a2e306f3bc1965e23b87397aeae6c9b63488ed59bb3daa78ebd041097
title: Filter Recommendations Using Dynamic Context Variables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_recommender_filter_using_dynamic_variable.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filter_using_dynamic_variable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af5cc6da08b2ec80054d4fd6f590017bb454574ab986f149f58987c0fa0d79ad
description: Build recommender filters that adapt to each user's context at runtime. Specify dynamic context variables for string, number, or date fields instead of fixed values, and the recommender resolves them from the personalization request.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Filter Recommendations Using Dynamic Context Variables

Build recommender filters that adapt to each user's context at runtime. Specify dynamic context variables for string, number, or date fields instead of fixed values, and the recommender resolves them from the personalization request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3576e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3576e40 ">To configure recommendation filters:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3576e40 ">Change and Edit Recommenders</td>

          </tr>
        </tbody>
      </table>

- Specify the dynamic context variable in Salesforce Merge Language (SML) format, for example, {!category}.
- When a user makes a personalization request, the recommender replaces the SML variable in the filter with the corresponding context attribute value on the personalization request. If there’s no value for the variable in the personalization request, the recommender discards the filter. For information about passing context variables in personalization requests, see [Request Personalization](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/decisioning-api-request-personalization.html).
- The variable can have up to 64 characters, including alphanumeric characters and underscores, but can’t have a prefix or suffix. For example, you can’t use {!myCategory}-category.
- A static filter can have only one dynamic context variable. To add multiple variables, create a static filter for each variable.
- When passing a date value as a context attribute for a date field filter, use ISO 8601 format: yyyy-MM-dd for date-only values, or yyyy-MM-ddTHH:mm:ss.SSSZ for date and time values.

1. On the Recommenders page, open the recommender that you want to add filters to.
2. Click **Edit**.
3. Click **Next** to progress through the Recommender Properties pages until you reach the Filters page.
4. On the Filters page, click **Add Condition**.
5. Select an item data graph resource.
6. For the filter type, select **Static**.
7. Select an operator for the filter condition.
    
    - For string fields, select **Matches**.
    - For number or date fields, select **Less Than**, **Greater Than**, **Between**, **Last/Next Number of Days**, or **Last/Next Number of Minutes**.
    - For number and date fields, the value field switches to a text input when you type { or paste a placeholder. To return to the native picker, clear the field.
    - When using **Between**, if either bound is a placeholder, the out-of-order bounds warning doesn't appear. The recommender evaluates the ordering at runtime.
8. Enter the dynamic context variable.
    
    ![Recommender filter page with two static filters. The values of the filters are {!Category} and {!color}.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_recommeder_dynamic_context_filter.png)
9. Click **Save**.

#### See Also

- [Set Up Dynamic Context Variables](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/set-up-dynamic-context-variables.html)
- [Request Personalization](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/decisioning-api-request-personalization.html)