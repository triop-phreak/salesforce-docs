---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fed5f5a0e56ff5df20d37ec5cdf35bddf4d2306dca8b5dab1121ce038a2ed59d
title: Add Filters to Your Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_visualize_pages_add_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_pages_add_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f511f0ab669bbb9400aacbc1b1a04ae3b22f5373cb9665658ecf06b0db86cb0
description: You can add filters to your page when you want to filter the page by any dimension, measurement, or date. Filters are defined in the Filters tab when in Edit Mode.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Add Filters to Your Page

You can add filters to your page when you want to filter the page by any dimension, measurement, or date. Filters are defined in the Filters tab when in Edit Mode.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d65618e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d65618e38 ">To add filters to a page </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65618e38 ">Admin and Power User</td>

          </tr>
        </tbody>
      </table>

The two types of filters are:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Page Filters</strong></td><td class="slds-cell-wrap">Enable you to filter the page by any dimension, measurement, or date.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Interactive FilterSet</strong></td><td class="slds-cell-wrap">Enables you to save different views of your dashboard page by saving the selections made to the interactive filter widgets on the page. The filtersets can then be applied as a filter option within the dashboard page.</td></tr></tbody></table>

To create a page filter.

1. In the dashboard page, click the pencil icon to enter edit mode.
2. In the Edit Page pane on the left, click **Page Filters**. Here you can see if there are any existing page filters.
3. Click **Add Filter**.
4. Select a dimension, measurement or date field. For example, select **Campaign Name**.
5. (Optional) Define a condition. For example, select **List Of** and then select the name of the campaign you are filtering by. Note that the condition options change according to the type of field you select.
6. If you add more than one filter, click **Group**. This groups the filters using an AND/Or condition and forms a single filter. Note that you can only create groups on dimension filters.