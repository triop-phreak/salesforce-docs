---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a50ffd3bd41d31cdf681acfc90421ad74c695fa8e3b6869f700718a962510dc
title: Manage Feature Access Across Multiple Data Spaces
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_manage_multiple_data_spaces.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_manage_multiple_data_spaces.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d96e821e30f6363697237bf6a0314970b225b0a6a2ad347c361e604f80f3738b
description: Learn to manage feature access across multiple data spaces.
products:
  - Data 360
release: "264"
---
# Manage Feature Access Across Multiple Data Spaces

Learn to manage feature access across multiple data spaces.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with add-on license: <strong>Data Spaces</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d62814e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62814e71 ">To manage data spaces:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62814e71 ">Manage Dataspace Scope</td>

          </tr>
        </tbody>
      </table>

If you have Data Cloud users who need to access multiple data spaces, create a dedicated permission set for feature access. This dedicated permission set connects a user with a specific data space to grant only feature-level access within it. It contains no object permissions. Use standard Data Cloud permission sets to grant users role-based object permissions. You can apply the dedicated permission set to any feature that is data space aware.

1. Create a dedicated permission set for each data space that requires specific access.
2. In **Data Cloud Data Space Management** settings, connect the dedicated permission set to the data space.
3. To grant users role and object permissions, assign a standard Data Cloud permission set, for example, Data Cloud Data Aware Specialist.
4. To grant users access to features in a specific data space, assign a dedicated permission set.
5. To control user access at the record level, under **Data Cloud Feature Permissions**, enable **View** or **Customize** for each feature.