---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb72c18990b6427390e9f25872c51ad3df7f16ab6604c65bf2e46fdc0c2bd441
title: Form Framework Editions and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_form_framework_editions_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_form_framework_editions_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ce1c80598d8d4e3d49f230a15cdea260f0a2920c5b40f2216988abc7318af9a
description: Review the supported products and editions for Form Framework. Then, learn about how your product handles permissions and how to assign them.
products:
  - Cross Cloud
release: "264"
---
# Form Framework Editions and Permissions

Review the supported products and editions for Form Framework. Then, learn about how your product handles permissions and how to assign them.

- [User Interface](#grmk_form_framework_editions_permissions__ui)
- [Editions](#grmk_form_framework_editions_permissions__editions)
- [Required Form Framework Permissions](#grmk_form_framework_editions_permissions__form_framework_permissions)
- [Other Required Permissions](#grmk_form_framework_editions_permissions__other_permissions)
- [Customizing Permissions](#grmk_form_framework_editions_permissions__customize_permissions)

## User Interface

The Form Framework feature is available in Lightning Experience.

## Editions

- Nonprofit Cloud: Enterprise, Unlimited, and Developer Editions
- Education Cloud: Enterprise, Unlimited, and Developer Editions
- Public Sector Solutions: Enterprise, Performance, Unlimited, and Developer Editions

## Required Form Framework Permissions

To use Form Framework, Salesforce admins and users need the user permission named Use Form Framework. Typically, a Salesforce admin assigns a permission set, which includes this user permission.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d749e110">Permission Set</th>
            <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d749e113">Products</th>
            <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d749e116">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d749e110 ">Form Framework Manager</td>

            <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d749e113 "><a name="grmk_form_framework_editions_permissions__ul_glb_3yl_tdc"><!-- --></a>
              <ul id="grmk_form_framework_editions_permissions__ul_glb_3yl_tdc">
                <li dir="ltr">Nonprofit Cloud for Grantmaking</li>

                <li dir="ltr">Public Sector Solutions</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d749e116 ">Assign to users who set up forms and applications.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d749e110 ">Form Framework User</td>

            <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d749e113 "><a name="grmk_form_framework_editions_permissions__ul_jlr_3yl_tdc"><!-- --></a>
              <ul id="grmk_form_framework_editions_permissions__ul_jlr_3yl_tdc">
                <li dir="ltr">Nonprofit Cloud for Grantmaking</li>

                <li dir="ltr">Public Sector Solutions</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d749e116 ">Assign to users who complete forms and applications in Salesforce CRM.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d749e110 ">Form Framework for Experience Cloud</td>

            <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d749e113 "><a name="grmk_form_framework_editions_permissions__ul_l25_3yl_tdc"><!-- --></a>
              <ul id="grmk_form_framework_editions_permissions__ul_l25_3yl_tdc">
                <li dir="ltr">Nonprofit Cloud for Grantmaking</li>

                <li dir="ltr">Public Sector Solutions</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d749e116 ">Assign to users who complete forms and applications in Experience
              Cloud.</td>

          </tr>
        </tbody>
      </table>

Don't see your product here? Contact your account executive for more information. Or look for a permission set that includes the Use Form Framework user permission. To see what’s included in a permission set, click **View Summary** on the permission set’s detail page in Setup. Review your cloud’s documentation, too.

## Other Required Permissions

In addition to the Form Framework permissions, you must be able to create and edit records for the objects and fields that you use with Form Framework. Check your product documentation to know the permission sets that give you access to the objects and fields for your forms.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-form_framework-264-0-0-production-enus/01f694db-93f8-4493-b998-f6f2bb506a75/images/icon_example.png)

Example For example, to set up a grant application, you also need the ability to create and edit records for the objects involved in the application. The Grantmaking Manager permission set includes these permissions.

## Customizing Permissions

If you customize Form Framework, such as by adding fields, create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the Form Framework permission set in addition to your custom permission sets. This approach makes sure that users always have the latest default permissions and is an alternative to cloning permission sets.