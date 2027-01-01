---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca056973ce311b7cb0c15ebb7fa76e63011d2d315cb4839f4115e456509c3037
title: Discovery Framework Editions and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/discovery_framework_editions_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c16984f71b66faad78645ba2c3dab11cc8109e93d604cdbeda2c76e5a50e635
description: Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Discovery Framework Editions and Permissions

Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.

- [User Interface](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&release=264.0.0&type=5)
- [Editions](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&release=264.0.0&type=5)
- [Required Discovery Framework Permissions](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&release=264.0.0&type=5)
- [Other Required Permissions](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&release=264.0.0&type=5)
- [Customizing Permissions](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&release=264.0.0&type=5)

## User Interface

Discovery Framework and Assessments is available in Lightning Experience.

## Editions

- Automotive Cloud: Enterprise, Unlimited, and Developer Editions
- Education Cloud: Enterprise, Performance, Unlimited, and Developer Editions
- Financial Services Cloud: Enterprise, Professional, and Unlimited Editions
- Health Cloud: Enterprise and Unlimited Editions
- Life Sciences Cloud: Enterprise and Unlimited Editions
- Manufacturing Cloud: Enterprise, Unlimited, and Developer Editions
- Net Zero Cloud: Enterprise, Performance, Unlimited, and Developer Editions with Net Zero Cloud Growth license
- Nonprofit Cloud: Enterprise, Unlimited, and Developer Editions
- Public Sector Solutions: Enterprise, Performance, Unlimited, and Developer Editions

## Required Discovery Framework Permissions

To use Discovery Framework, Salesforce admins and users need the user permission Discovery Framework Platform User. Typically, a Salesforce admin assigns a permission set that includes this user permission. Because the feature is included in multiple products, the products and licenses in your org determine which permission set is available.

These permission sets include the Discovery Framework user permission, permission set license, and full access to all Discovery Framework assessment objects and fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.052631578947366%">
          <col style="width:36.84210526315789%">
          <col style="width:42.10526315789473%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3464e133">Product</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3464e136">Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3464e139">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e133 ">Automotive Cloud</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e136 ">Dynamic Assessent Access</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e139 ">Provides access to the assessments objects and features. Doesn’t include the user
              permission Discovery Framework Platform User.</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e133 ">Education Cloud</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e136 ">Education Cloud Full Access</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e139 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e133 ">Financial Services Cloud</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e136 ">
              <p>FSC Sales </p>
              <p>OR </p>
              <p>FSC Service</p>
              <p> OR </p>
              <p style="margin-bottom:0;">Financial Services Cloud
                Extension</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e139 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e133 ">Health Cloud</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e136 ">Health Cloud Foundation</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e139 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e133 ">Life Sciences Cloud</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e136 ">Product Catalog Management Designer</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e139 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e133 ">Manufacturing Cloud</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e136 ">Dynamic Assessent Access</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e139 ">Provides access to the assessments objects and features. Doesn’t include the user
              permission Discovery Framework Platform User.</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e133 ">Net Zero Cloud</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e136 ">Disclosure and Compliance Hub User</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e139 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e133 ">Nonprofit Cloud</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e136 ">Industries Assessment</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e139 ">Industries Assessment isn’t provided. See <a href="https://help.salesforce.com/s/articleView?id=ind.psc_create_industries_assessment_permission_set.htm&amp;type=5&amp;language=en_US" target="_blank">Create the Industries Assessment
                Permission Set</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e133 ">Public Sector Solutions</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e136 ">Industries Assessment</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e139 ">Industries Assessment isn’t provided. See <a href="https://help.salesforce.com/s/articleView?id=ind.psc_create_industries_assessment_permission_set.htm&amp;type=5&amp;language=en_US" target="_blank">Create the Industries Assessment
                Permission Set</a>.</td>

          </tr>
        </tbody>
      </table>

Don’t see your product? Contact your account executive for more information. Or look for a permission set that includes the user permission Discovery Framework Platform User. To see what’s included in a permission set, click **View Summary** on the permission set’s detail page in Setup. Review your cloud’s documentation, too.

## Other Required Permissions

These permission sets are also required for Discovery Framework setup in all products.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3464e295">Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3464e298">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e295 ">OmniStudio Admin</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e298 ">Assign to admins who create or edit Discovery Framework Omniscript
              assessments.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e295 ">OmniStudio User</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e298 ">Assign to users who run Discovery Framework Omniscript assessments.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e295 ">Document Checklist</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e298 ">Assign to admins who set up document types and categories for document decision
              requirements and the Document Matrix element.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e295 ">Rule Engine Designer</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e298 ">Assign to users who configure decision tables for document decision requirements and
              the Document Matrix element.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e295 ">
              <p>Rule Engine Designer</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Rule Engine Runtime</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d3464e298 ">Assign to users who complete Discovery Framework Omniscript assessments that have a
              Document Matrix element.</td>

          </tr>
        </tbody>
      </table>

## Customizing Permissions

If you customize Discovery Framework, such as adding fields, create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the Discovery Framework permission set in addition to your custom permission sets. This approach ensures that you always have the latest default permissions and is an alternative to cloning permission sets.

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&type=5&language=en_US)
- [Muting Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_muting.htm&type=5&language=en_US)