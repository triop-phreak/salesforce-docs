---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a514ea51dc5fe8fce55b201ca11fe938fe89583823ba4b9d168ba90948941dfa
title: View, Edit, Clone, Delete a Context Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/context_service_view_edit_clone_delete_a_context_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.context_service_view_edit_clone_delete_a_context_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 484cab308aba7014bd12950e84dd05cb71ece0d43205b6820d45511be748d468
description: View filter conditions and sort order details of a filter in a standard context definition. Edit or clone filters from a custom context definition to iterate over existing filter conditions and sort order details. Delete unnecessary filters from the Filter list in your customer context definition.
products:
  - Manufacturing
release: "264"
---
# View, Edit, Clone, Delete a Context Filter

View filter conditions and sort order details of a filter in a standard context definition. Edit or clone filters from a custom context definition to iterate over existing filter conditions and sort order details. Delete unnecessary filters from the Filter list in your customer context definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> editions for Industries clouds where Context Service is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4253e76">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4253e76 ">To view context filters in standard definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4253e76 ">
              <p style="margin-bottom:0;">Context Service Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4253e76 ">To edit, clone, or delete context filters in custom definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4253e76 ">
              <p style="margin-bottom:0;">Context Service Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

## View Filters

You can only view the details of a filter in a standard definition.

1. In Setup, find and select **Context Definitions**.
2. In the Standard Definitions tab, select the context definition which contains the filter you want to view.
3. Click the Filters tab.
4. To view a context filter, in the dropdown of the filter, click **View**.

## Edit, Clone, or Delete Filters

You can edit, clone, or delete filters in a custom definition.

1. In Setup, find and select **Context Definitions**.
2. In the Custom Definitions tab, select the context definition where you want to clone a filter.
3. Click the Filters tab.
4. To edit, clone or delete filters, follow these steps <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <tbody><tr class="">
                <th style="vertical-align:top;" headers="d4253e224-option" id="d4253e228">
                  <p>To clone a context filter</p>
                </th>

                <td style="vertical-align:top;" headers="d4253e224-desc d4253e228">
                  <ol>
                    <li>
                      <p>In the dropdown of the filter you want to clone, click Clone. </p>
                    </li>

                    <li>
                      <p>Enter a <strong>Filter</strong>
                        <strong>Name</strong>, <strong>API Name</strong>, and <strong>Description</strong>.
                      </p>
                    </li>

                    <li>
                      <p>Enter the filter conditions and sort order details, then save your changes.</p>
                    </li>

                  </ol>
                </td>

              </tr>
              <tr class="">
                <th style="vertical-align:top;" headers="d4253e224-option" id="d4253e273">
                  <p>To edit a context filter</p>
                </th>

                <td style="vertical-align:top;" headers="d4253e224-desc d4253e273">
                  <ol>
                    <li>
                      <p>In the dropdown of the filter you want to edit, click Edit.</p>
                    </li>

                    <li>
                      <p>Edit the details of the filter.</p>
                    </li>

                    <li>
                      <p>Save your changes.</p>
                    </li>

                  </ol>
                </td>

              </tr>
              <tr class="">
                <th style="vertical-align:top;" headers="d4253e224-option" id="d4253e306">To delete a context filter</th>

                <td style="vertical-align:top;" headers="d4253e224-desc d4253e306">In the dropdown of the filter you want to delete, click Delete, then click
                  OK.</td>

              </tr>
            </tbody></table>