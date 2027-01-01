---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf4669f6e264b08112aba6daa82ba485d185f3c931c380f5786471b7b84a03c1
title: Appointment Bundle Propagation Policy Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_bundle_propagation_policy_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_bundle_propagation_policy_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94e2706e5686e74814265b39e5694334c166c45377fac049e273ae32e7e6baba
description: Appointment Bundle Propagation Policies have the following fields.
products:
  - Field Service
release: "264"
---
# Appointment Bundle Propagation Policy Fields

Appointment Bundle Propagation Policies have the following fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73540e69">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73540e72">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e69 ">Add Constant Value</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e72 ">Indicates if you want to enable adding a constant value to the bundle members.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e69 ">Additional Constant Value</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e72 ">The additional constant value that is connected to the initial constant value to be
              added to the bundle members.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e69 ">Bundle Field Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e72 ">Name of the source field in the bundle from which the value is taken. </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e69 ">Bundle Member Field Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e72 ">Name of the target field in the bundle member where the value is inherited from the
              bundle.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e69 ">Bundle Policy</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e72 ">ID of the parent bundle policy.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e69 ">Constant Date Value</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e72 ">Represents how the date value is determined.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e69 ">Constant Value</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e72 ">
              <p>The constant value to be added to the bundle members.</p>
              <p>Possible values are: </p>
              <ul>
                <li><code>End of Day</code></li>
                <li><code>Now</code></li>
                <li><code>Null</code></li>
                <li><code>Start of Day</code></li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e69 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e72 ">The name of the appointment bundle propagation policy.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e69 ">Update on Add</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e72 ">Indicates if you want to enable updating the fields of the bundle members when they
              are added to the bundle.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e69 ">Update on Remove</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e72 ">Indicates if you want to enable updating the fields of the bundle members when they
              are removed from the bundle.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e69 ">Update on Unbundle</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73540e72 ">Indicates if you want to enable updating the fields of the bundle members when
              performing the Unbundle action.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Create an Appointment Bundle Propagation Policy](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_propagation_policy.htm&release=264.0.0&type=5 "Create a policy to determine when and how the bundle service appointment updates the fields of the bundle member service appointments. And you can create multiple propagation policies for each bundle policy. Each propagation policy controls how one bundle member service appointment field is populated.")