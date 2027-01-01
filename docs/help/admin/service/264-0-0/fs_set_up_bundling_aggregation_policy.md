---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca772b3e0fef6db318b4d73e236dcba35e116023e5be496bc424fc61016b06ef
title: Create an Appointment Bundle Aggregation Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_set_up_bundling_aggregation_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_aggregation_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fa37cf99f30c2b135c72b35173b4a33e983f18e10143a7cdbc59cc1d1416f85
description: Use the default aggregation policies, or create policies to determine when and how bundle member service appointments update the bundle service appointment fields. And you can create multiple aggregation policies for each bundle policy. Each aggregation policy controls how one bundle service appointment field is populated.
products:
  - Field Service
release: "264"
---
# Create an Appointment Bundle Aggregation Policy

Use the default aggregation policies, or create policies to determine when and how bundle member service appointments update the bundle service appointment fields. And you can create multiple aggregation policies for each bundle policy. Each aggregation policy controls how one bundle service appointment field is populated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101871e76">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101871e76 ">To create items:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101871e76 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. If your service appointments have custom fields, make sure to give the fields read and edit access. See [Appointment Bundling Limitations](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_limitations.htm&release=264.0.0&type=5 "Review the limitations of Appointment Bundling.").
    1. From Setup, in the Quick Find box, enter Users, and then select **Permission Sets**.
    2. Click **Field Service Integration**.
    3. Click **Object Settings**.
    4. Click **Service Appointment**.
    5. For each custom field, select **Read Access** and **Edit Access**.
2. In the Appointment Bundle Policy, go to the Related tab.
3. In the Appointment Bundle Aggregation Policies panel, click **New**.
4. Under Information:
    1. Give the policy a unique name.
    2. To set the order that triggers this aggregation, in Aggregation Order, enter a unique number. For example, enter 1 to trigger this policy first.
    3. In Recordset Filter Criteria, enter a recordset filter criteria to aggregate the bundle members. You can aggregate only the service appointments that meet this criteria.
    4. If you don’t want this aggregation policy to apply to bundle members that are added after the bundle is created, select **Aggregate only when the bundle is created**.
5. Under Aggregation Settings:
    1. In the Bundle’s Target Field, select a bundle service appointment field. This field is populated by the aggregation. The fields in the list are service appointment fields, not work order fields. The only exception is Skill Requirements, which is a work order field.
        
        Don’t configure the Status field in an aggregation policy. Use the Appointment Bundle Config to control how the Status field behaves.
        
        If you select a formula field in the Source Field, select a matching field type in the Bundle’s Target Field.
    2. Select an aggregation action that works with the type of field selected for the bundle’s target field.
    3. Complete the remaining fields according to the type of field selected for the bundle’s target field.
6. Save your changes.

- **[Aggregation Configurations](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_aggregation_policy.htm&release=264.0.0&type=5)**  
    You can create a custom aggregation for any bundle service appointment field.

## Aggregation Configurations

You can create a custom aggregation for any bundle service appointment field.

### Aggregation Field Type—Boolean

  
| Aggregation Actions | Fields to Populate | Result |
| --- | --- | --- |
| Apply OR operation | Source Field | If the selected bundle member field’s value for any bundle members is set to true, set the selected bundle field’s value to true. If not, set it to false. |
| Apply AND operation | Source Field | If the selected bundle member field’s value for all bundle members is set to true, set the selected bundle field’s value to true. If not, set it to false. |
| Set constant value | Constant Value—Enter True or False | Ignore the values of the bundle member’s field, and set the selected bundle’s field to this value (true or false). |
| Has at least one bundle member in filter criteria | Recordset Filter Criteria | If at least one bundle member meets the recordset filter criteria, set the selected bundle’s field value to true. If not, set it to false. |

### Aggregation Field Type—Date

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d101871e410">Aggregation Actions</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d101871e413">Fields to Populate </th>
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d101871e416">Result</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Aggregation Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e410 ">Find earliest</td>

                <td data-label="Fields to Populate" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e413 ">Source Field</td>

                <td data-label="Result" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e416 ">Find the bundle member that has the earliest date, and enter this date in the
                  selected bundle field.</td>

              </tr>
              <tr class="">
                <td data-label="Aggregation Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e410 ">Find latest</td>

                <td data-label="Fields to Populate" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e413 ">Source Field</td>

                <td data-label="Result" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e416 ">Find the bundle member that has the latest date in the selected bundle member
                  field, and enter this date in the selected bundle field.</td>

              </tr>
              <tr class="">
                <td data-label="Aggregation Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e410 ">Set constant value</td>

                <td data-label="Fields to Populate" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e413 ">Constant Date Value—Select <strong class="uicontrol">Null</strong>,
                  <strong class="uicontrol">Now</strong>, <strong class="uicontrol">End of Day</strong>, or <strong class="uicontrol">Start
                    of Day</strong>
                </td>

                <td data-label="Result" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e416 ">Ignore the values of the bundle member’s field, and set the selected bundle’s
                  field to this constant value (Null, Now, End of Day, or Start of Day).</td>

              </tr>
              <tr class="">
                <td data-label="Aggregation Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e410 ">Sum based on bundle fields</td>

                <td data-label="Fields to Populate" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e413 ">
                  <ul>
                    <li>Source Field</li>

                    <li>Constant Value—in hours</li>

                  </ul>
                  <p>OR </p>
                  <ul>
                    <li>Source Field </li>

                    <li>Additional Source Field (must be a numeric field in hours)</li>

                  </ul>
                </td>

                <td data-label="Result" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e416 ">
                  <p>Take the selected bundle field’s value, add the constant value, and enter this
                    date in the selected bundle field. </p>
                  <p>OR</p>
                  <p style="margin-bottom:0;">Take the selected bundle field’s
                    value, add the additional bundle field’s value, and enter this date in the
                    selected bundle field.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Aggregation Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e410 ">Subtract based on bundle fields </td>

                <td data-label="Fields to Populate" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e413 ">
                  <ul>
                    <li>Source Field</li>

                    <li>Constant Value—in hours</li>

                  </ul>
                  <p>OR </p>
                  <ul>
                    <li>Source Field </li>

                    <li>Additional Source Field (must be a numeric field in hours)</li>

                  </ul>
                </td>

                <td data-label="Result" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e416 ">
                  <p>Take the selected bundle field’s value, subtract the entered constant value,
                    and enter this date in the selected bundle field. </p>
                  <p>OR</p>
                  <p style="margin-bottom:0;">Take the selected
                    bundle field’s value, subtract the additional bundle field’s value, and enter this
                    date in the selected bundle field.</p>
                </td>

              </tr>
            </tbody>
          </table>

### Aggregation Field Type—Lookup

  
| Aggregation Actions | Fields to Populate | Result |
| --- | --- | --- |
| Find minimum | Source Field | Find the bundle member that has the lowest ID, and enter this value in the selected bundle field. |
| Find maximum | Source Field | Find the bundle member that has the highest ID, and enter this value in the selected bundle field. |
| Set constant value | Constant Value—Enter an ID | Enter this ID in the selected bundle’s field. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Unsupported lookup fields don’t appear in the list of fields for selection.

### Aggregation Field Type—Numeric

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d101871e632">Aggregation Actions</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d101871e635">Fields to Populate </th>
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d101871e638">Result</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Aggregation Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e632 ">Find minimum</td>

                <td data-label="Fields to Populate" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e635 ">Source Field</td>

                <td data-label="Result" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e638 ">Find the bundle member that has the lowest numeric value, and enter this value
                  in the selected bundle field.</td>

              </tr>
              <tr class="">
                <td data-label="Aggregation Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e632 ">Find maximum</td>

                <td data-label="Fields to Populate" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e635 ">Source Field</td>

                <td data-label="Result" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e638 ">Find the bundle member that has the highest numeric value, and enter this value
                  in the selected bundle field.</td>

              </tr>
              <tr class="">
                <td data-label="Aggregation Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e632 ">Set constant value</td>

                <td data-label="Fields to Populate" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e635 ">Constant Value</td>

                <td data-label="Result" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e638 ">Ignore the values of the bundle member’s field, and enter this constant value
                  in the selected bundle’s field.</td>

              </tr>
              <tr class="">
                <td data-label="Aggregation Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e632 ">
                  <p>Set downscaled duration </p>
                  <p style="margin-bottom:0;">You can apply this action to any numeric field, not
                    just duration fields.</p>
                </td>

                <td data-label="Fields to Populate" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e635 ">
                  <ul>
                    <li>Downscale Sorting Direction</li>

                    <li>(Optional) Maximum Bundle Duration </li>

                    <li>Source Field </li>

                    <li>At least one Appointment Bundle Aggregation Duration Downscale form (see <a href="https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_aggregation_downscale_policy.htm&amp;release=264.0.0&amp;type=5" title="Account for one-time tasks that are part of a bundle by downscaling the duration of the bundle member service appointments. You can create multiple aggregation duration downscales.">Create Appointment Bundle Aggregation Duration Downscales</a>)</li>

                  </ul>
                </td>

                <td data-label="Result" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e638 "><a name="fs_set_up_bundling_aggregation_custom__ul_wz2_24c_jgc"><!-- --></a>
                  <ul id="fs_set_up_bundling_aggregation_custom__ul_wz2_24c_jgc">
                    <li>Sort the bundle members according to the selected source field in the
                      direction defined in the Downscale Sorting Direction field.</li>

                    <li>Take the bundle members in the range defined by the From Bundle Member Number
                      and To Bundle Member Number fields (in the Appointment Bundle Aggregation
                      Duration Downscales form). </li>

                    <li>Calculate the reduction applied to each bundle member according to the
                      Percentage of Reduction field. </li>

                    <li>For each bundle member, compare the result to the Max Reduction field. <a name="fs_set_up_bundling_aggregation_custom__ul_xz2_24c_jgc"><!-- --></a>
                      <ul id="fs_set_up_bundling_aggregation_custom__ul_xz2_24c_jgc">
                        <li>If the max reduction is higher, reduce the result of the Percentage of
                          Reduction calculation from the duration of the bundle member. </li>

                        <li>If the max reduction is lower, reduce the value of the Max Reduction field
                          from the duration of the bundle member. </li>

                      </ul>
                    </li>

                    <li>If you have defined additional Aggregation Duration Downscaling forms, also
                      consider them.</li>

                    <li>Sum the results of all the calculated durations of the bundle members. </li>

                    <li>Compare the calculated bundle duration result to the value entered in the
                      Maximum Bundle Duration field. If the maximum bundle duration is lower, use this
                      value.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Aggregation Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e632 ">Subtract based on bundle fields</td>

                <td data-label="Fields to Populate" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e635 ">
                  <ul>
                    <li>Source Field</li>

                    <li>Constant Value</li>

                  </ul>
                  <p>OR </p>
                  <ul>
                    <li>Source Field </li>

                    <li>Additional Source Field (must be a numeric field in hours)</li>

                  </ul>
                </td>

                <td data-label="Result" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e638 ">
                  <p>Take the selected bundle field’s value, subtract the entered constant value,
                    and enter this number in the selected bundle field. </p>
                  <p>OR</p>
                  <p style="margin-bottom:0;">Take the selected
                    bundle field’s value, subtract the additional bundle field’s value, and enter this
                    number in the selected bundle field.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Aggregation Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e632 ">Sum based on bundle fields</td>

                <td data-label="Fields to Populate" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e635 ">
                  <ul>
                    <li>Source Field</li>

                    <li>Constant Value</li>

                  </ul>
                  <p>OR </p>
                  <ul>
                    <li>Source Field </li>

                    <li>Additional Source Field (must be a numeric field in hours)</li>

                  </ul>
                </td>

                <td data-label="Result" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e638 ">
                  <p>Take the selected bundle field’s value, add the entered constant value, and
                    enter this number in the selected bundle field. </p>
                  <p>OR</p>
                  <p style="margin-bottom:0;">Take the selected bundle
                    field’s value, add the additional bundle field’s value, and enter this number in
                    the selected bundle field.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Aggregation Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e632 ">Sum based on bundle members</td>

                <td data-label="Fields to Populate" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e635 ">
                  <ul>
                    <li>Source Field </li>

                    <li>(Optional) Constant Value </li>

                  </ul>
                </td>

                <td data-label="Result" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e638 ">
                  <p>Sum the values of the selected bundle member field, and enter this number in
                    the selected bundle field. </p>
                  <p>OR</p>
                  <p style="margin-bottom:0;">Add the constant value to each bundle
                    member’s field value, sum the values, and enter this number in the selected bundle
                    field. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Aggregation Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e632 ">Count Bundle Members in Filter Criteria</td>

                <td data-label="Fields to Populate" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e635 ">Recordset Filter Criteria</td>

                <td data-label="Result" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e638 ">Count how many bundle members answer the recordset filter criteria, and enter
                  this number in the selected bundle field.</td>

              </tr>
            </tbody>
          </table>

### Aggregation Field Type—Picklist

  
| Aggregation Actions | Fields to Populate | Result |
| --- | --- | --- |
| Find minimum | Source Field | Find the bundle member that has the lowest alphabetic or numeric value, and enter this value in the selected bundle field. |
| Find maximum | Source Field | Find the bundle member that has the highest alphabetic or numeric value, and enter this value in the selected bundle field. |
| Set constant value | Constant value—According to the values in this field’s picklist | Use the entered constant value for the selected bundle field’s value. |

### Aggregation Field Type—Picklist-Multi

  
| Aggregation Actions | Fields to Populate | Result |
| --- | --- | --- |
| Clear value | — | Leave the selected bundle’s field empty. |
| Intersect | Source Field | Take only the values from the bundle member field that appear in all of the bundle members, and list them in the bundle’s field. |
| Unite | Source Field | Take all the values from the bundle member’s field and list them in the bundle’s field. |

### Aggregation Field Type—Skills, Bundle’s Target Field—Skill Requirements

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d101871e1021">Aggregation Actions</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d101871e1024">Fields to Populate </th>
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d101871e1027">Result</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Aggregation Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1021 ">Clear value</td>

                <td data-label="Fields to Populate" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1024 ">—</td>

                <td data-label="Result" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1027 ">Leave the selected bundle’s field empty. </td>

              </tr>
              <tr class="">
                <td data-label="Aggregation Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1021 ">Intersect</td>

                <td data-label="Fields to Populate" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1024 ">—</td>

                <td data-label="Result" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1027 ">
                  <p>Take only the skills that appear in all the bundle members, and list them in
                    the bundle’s field.</p>
                  <p style="margin-bottom:0;">The level for each skill is taken from the bundle member with
                    the lowest level. Null is considered the lowest level.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Aggregation Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1021 ">Unite</td>

                <td data-label="Fields to Populate" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1024 ">—</td>

                <td data-label="Result" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1027 ">
                  <p>Take all the skills from the bundle members and list them in the bundle’s
                    field.</p>
                  <p style="margin-bottom:0;">The level for each skill is taken from the bundle member with the lowest
                    level. Null is considered the lowest level.</p>
                </td>

              </tr>
            </tbody>
          </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note If the skills are updated in a bundle member service appointment after the bundle is created, the skills aren’t aggregated to the bundle service appointment. Update the bundle service appointment’s skills manually.

### Aggregation Field Type—String

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d101871e1100">Aggregation Actions</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d101871e1103">Fields to Populate </th>
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d101871e1106">Result</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Aggregation Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1100 ">Find minimum</td>

                <td data-label="Fields to Populate" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1103 ">Source Field</td>

                <td data-label="Result" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1106 ">Find the bundle member that has the lowest alphabetic value, and enter this
                  value in the selected bundle field.</td>

              </tr>
              <tr class="">
                <td data-label="Aggregation Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1100 ">Find maximum</td>

                <td data-label="Fields to Populate" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1103 ">Source Field</td>

                <td data-label="Result" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1106 ">Find the bundle member that has the highest alphabetic value, and enter this
                  value in the selected bundle field.</td>

              </tr>
              <tr class="">
                <td data-label="Aggregation Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1100 ">Set constant value</td>

                <td data-label="Fields to Populate" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1103 ">Constant Value</td>

                <td data-label="Result" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1106 ">Enter this constant value in the selected bundle’s field.</td>

              </tr>
              <tr class="">
                <td data-label="Aggregation Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1100 ">Sum based on bundle members</td>

                <td data-label="Fields to Populate" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1103 ">
                  <ul>
                    <li>Source Field </li>

                    <li>(Optional) Allow the same value to appear more than once </li>

                  </ul>
                </td>

                <td data-label="Result" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1106 ">
                  <p>List the values of the selected bundle member field in the selected bundle
                    field. To allow the same value to appear more than once, select <strong class="uicontrol">Allow the
                      same value to appear more than once</strong>.</p>
                  <p><a href="https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_limitations.htm&amp;release=264.0.0&amp;type=5" title="Review the limitations of Appointment Bundling.">Appointment Bundling Limitations</a>:</p>
                  <ul>
                    <li>Make sure that the length of the string field can contain enough values to
                      populate the bundle service appointment field. From Setup, open the Object
                      Manager. Click <strong class="uicontrol">Service Appointment</strong>, and then click
                      <strong class="uicontrol">Fields &amp; Relationships</strong>. Edit the length under Text
                      Options.
                    </li>

                    <li>If you select to allow the same value to appear more than once, make sure that
                      the field’s configuration settings support it. From Setup, open the Object
                      Manager. Click <strong class="uicontrol">Service Appointment</strong>, and then click
                      <strong class="uicontrol">Fields &amp; Relationships</strong>. Edit the relevant field,
                      and deselect <strong class="uicontrol">Do not allow duplicate values</strong>.
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Aggregation Actions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1100 ">Sum based on bundle fields</td>

                <td data-label="Fields to Populate" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1103 ">
                  <ul>
                    <li>Source Field </li>

                    <li>Additional Source Field</li>

                  </ul>
                  <p>OR</p>
                  <ul>
                    <li>Constant Value </li>

                    <li>Additional Source Field </li>

                  </ul>
                </td>

                <td data-label="Result" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d101871e1106 ">
                  <p>Take the selected bundle field value, add the additional bundle field value,
                    and enter this value in the selected bundle field. </p>
                  <p>OR</p>
                  <p style="margin-bottom:0;">Take the entered
                    constant value, add the additional bundle field value, and enter this value in the
                    selected bundle field.</p>
                </td>

              </tr>
            </tbody>
          </table>

#### See Also

- [Create an Appointment Bundle Config](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_bundle_config_policy.htm&release=264.0.0&type=5 "Use the default configuration, or edit it to determine the status behavior when bundling and unbundling service appointments. These configuration settings apply to all your bundles.")
- [Default Appointment Bundle Policy](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_default_policies.htm&release=264.0.0&type=5 "If no policies exist, a default appointment bundle policy is created along with some of its related policies. Access Appointment Bundle Policy from the App Launcher. Access the remaining policies from the Related tab of the appointment bundle policy.")