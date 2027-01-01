---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c613dc16acffe76d5a63d0d1151b35a305a6b151793412556acc942609e4bd9a
title: Permission Sets for Business Rules Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/bre_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.bre_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9642ce36a1d5ef28eb12ce395237b77d14cef117c260b4254ffedb45fd5572f7
description: Review the level of access and permissions provided by the permission sets that are associated with Business Rules Engine permission set licenses. The number of permission set licenses in your Salesforce org depends on your license configuration and on how your Industries solution is packaged. Permission set licenses entitle users to access features that aren’t included in their user licenses.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Permission Sets for Business Rules Engine

Review the level of access and permissions provided by the permission sets that are associated with Business Rules Engine permission set licenses. The number of permission set licenses in your Salesforce org depends on your license configuration and on how your Industries solution is packaged. Permission set licenses entitle users to access features that aren’t included in their user licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" id="d31514e71">Included Permissions</th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d31514e74">Business Rules Engine Permission Sets</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31514e80">Rule Engine Runtime</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31514e83">Rule Engine Designer</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Rule Engine Runtime" class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e71 ">Run expression sets and lookup tables</td>

            <td data-label="Rule Engine Designer" class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e74 d31514e80 ">Yes</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e74 d31514e83 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Rule Engine Runtime" class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e71 ">Read access to Business Rules Engine objects</td>

            <td data-label="Rule Engine Designer" class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e74 d31514e80 ">Yes</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e74 d31514e83 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Rule Engine Runtime" class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e71 ">Create, Update, Delete access to Business Rules Engine objects</td>

            <td data-label="Rule Engine Designer" class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e74 d31514e80 ">No</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e74 d31514e83 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Rule Engine Runtime" class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e71 ">Use context definition tags as list variables in expression sets</td>

            <td data-label="Rule Engine Designer" class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e74 d31514e80 ">No</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e74 d31514e83 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Rule Engine Runtime" class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e71 ">Read decision tables</td>

            <td data-label="Rule Engine Designer" class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e74 d31514e80 ">Yes</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e74 d31514e83 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Rule Engine Runtime" class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e71 ">Create, Update, Delete decision tables</td>

            <td data-label="Rule Engine Designer" class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e74 d31514e80 ">No</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e74 d31514e83 ">Yes</td>

          </tr>
        </tbody>
      </table>

The permission sets give create, read, edit, and delete access to these Business Rules Engine objects.

- Expression Set
- Expression Set Version
- Decision Matrix
- Decision Matrix Version
- Decision Matrix Row
- Decision Matrix Column
- Decision Matrix Column Range

## Additional Permission Sets

Use these additional permission sets to extend Business Rules Engine features.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31514e218">Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31514e221">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e218 ">Context Service Admin</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e221 ">
              <p>Provides access to Context Service objects and features.</p>
              <p style="margin-bottom:0;">When your Salesforce org
                has Business Rules Engine and Context Service enabled together, you can create and activate
                context definitions. Rule designers can then use the context definition’s tags as list
                variables in expression set versions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e218 ">Context Service Runtime</td>



            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e221 ">Enables
              users to run expression sets that use context definition tags as list
              variables.</td>



          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e218 ">Decision Explainer Service Access</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d31514e221 ">
              <p>Provides access to Decision Explainer features and objects</p>
              <p style="margin-bottom:0;">When your Salesforce org
                has Business Rules Engine and Decision Explainer enabled together, you can use Decision
                Explainer to configure and show explanations for an expression set’s version steps to your
                user. You can also capture action logs for every run of an expression set.</p>
            </td>

          </tr>
        </tbody>
      </table>

For a list of all Business Rules Engine permission set licenses, see [Business Rules Engine Permission Set Licenses](https://salesforce.quip.com/b0qUAM0bw1Hk).