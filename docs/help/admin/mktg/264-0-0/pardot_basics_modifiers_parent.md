---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f5df1de7a65210795f0dfeeb306017b3899d31593fda76cd23ae0c1f4c4df25
title: Variable Tag Modifiers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_basics_modifiers_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_basics_modifiers_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9172c6f0a11a8d071afde6e2172179050c725aefe10776e1f2184f2b5211093b
description: A modifier is a string added to a prospect field variable tag that tells the system how to format the output. You can also use a modifier to protect your embedded data and ensure that it’s inserted properly.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Variable Tag Modifiers

A modifier is a string added to a prospect field variable tag that tells the system how to format the output. You can also use a modifier to protect your embedded data and ensure that it’s inserted properly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

You append a modifier to the field name before the closing %% inside the curly braces. A variable tag with a modifier looks like this, where modifier is the modifier type: %%field\_ID{modifier}%%.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42206e65">Modifier Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42206e68">Format</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42206e71">Use Case</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Modifier Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42206e65 ">HTML (Standard)</td>

          <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d42206e68 ">{js}</td>

          <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d42206e71 ">
            <ul>
              <li>Redirect to thank you pages based on form field values</li>

              <li>Prevent competitors from accessing content on form submission</li>

              <li>Pass a redirect URL to a form as a hidden field</li>

              <li>Use custom JavaScript that contains variable tags</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Modifier Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42206e65 ">Raw</td>

          <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d42206e68 ">{raw}</td>

          <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d42206e71 ">
            <ul>
              <li>Insert a complete URL</li>

              <li>Insert an HTML code snippet or other code that you don’t want modified</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Modifier Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d42206e65 ">URL</td>

          <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d42206e68 ">{url}</td>

          <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d42206e71 ">
            <ul>
              <li>Insert a parameter in a URL</li>

              <li>Use a referral form to allow someone visiting your website to submit someone
                else’s information</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [HML Merge Field Modifiers in Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_merge_field_modifiers.htm&release=264.0.0&type=5 "The merge field values you embed in your content can vary in format and use. Modifiers are strings added to merge fields that tell the system how to format the output. Handlebars Merge Language (HML) supports modifiers that protect sensitive information and keeps your embedded data clean for people to read.")