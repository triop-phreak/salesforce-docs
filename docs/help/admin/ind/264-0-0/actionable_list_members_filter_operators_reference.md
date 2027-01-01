---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2bc434008690781d5e485903e01eb59df4a7bd9e06b99e87f7b00bc6c6602f0
title: Filter Operators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_list_members_filter_operators_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_list_members_filter_operators_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d195a317b0cd248b93425bc1ea4073c47731792a1924c9f181fd55d1c2f93c17
description: The operator in a filter is like the verb in a sentence. Operators specify how filter criteria relate to each other. Refer to this list of filter operators when setting filters on actionable list members or prospects.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Filter Operators

The operator in a filter is like the verb in a sentence. Operators specify how filter criteria relate to each other. Refer to this list of filter operators when setting filters on actionable list members or prospects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.actionable_list_members_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Actionable List Members in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.42857142857143%">
          <col style="width:82.57142857142857%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10298e78">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10298e81">Uses</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d10298e78 ">Equals</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d10298e81 ">Use for an exact match. For example, “Billing Country equals US.”</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d10298e78 ">Less than</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d10298e81 ">Use for results that are less than the value you enter. For example, “Quota less than
              20000” returns records where the quota field ranges from 0 to 19,999.99.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d10298e78 ">Greater than</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d10298e81 ">Use when you want results that exceed the value you enter. For example, “Quota greater
              than 20000” returns records where the quota amount begins at 20,000.01.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d10298e78 ">Less or equal</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d10298e81 ">Use for results that match or are less than the value that you enter.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d10298e78 ">Greater or equal</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d10298e81 ">Use for results that match or exceed the value that you enter.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d10298e78 ">Not equals </td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d10298e81 ">
              <p>Shows results that don’t have the value that you enter. This operator is useful for
                eliminating empty fields. For example, “Email not equal to &lt;blank&gt;.”</p>
              <p style="margin-bottom:0;">If evaluating more
                than one value, none of the specified values can exist on the record. For example, if you
                specify <samp class="parmname">not equal to</samp> A &amp; C, only records where the value is
                neither A nor C are returned.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d10298e78 ">Contains</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d10298e81 ">Use for fields that include your search string, but sometimes also include other
              information. For example, “Account contains California” finds California Travel, California
              Pro Shop, and Surf California. Keep in mind that if you enter a short search string, it can
              match a longer word. For example, “Account contains pro” finds California Pro Shop and
              Promotions Corporation. This operator isn’t case-sensitive except when it's used in roll-up
              summary (RSF) field filters. For example, you have this filter criteria for an RSF field:
              Opportunity name contains widgets. The query that creates the RSF field value only returns
              records with a name value that contains widgets. Records with name values that contain
              Widgets or WIDGETS aren’t included.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d10298e78 ">Starts with</td>

            <td data-label="Uses" class="slds-cell-wrap" style="vertical-align:top;" headers="d10298e81 ">Use when you know what your value starts with, but not the exact text. This operator
              is a narrower search term than “contains.” For example, if you enter “Account starts with
              California,” you find California Travel and California Pro Shop, but not Surf
              California.</td>

          </tr>
        </tbody>
      </table>