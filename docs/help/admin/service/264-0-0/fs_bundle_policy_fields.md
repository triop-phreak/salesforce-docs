---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a82a72486f0d5157c6abe05fdc14df9e37a2e13eb04161cf6df477a6bffd3e58
title: Appointment Bundle Policy Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_bundle_policy_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_bundle_policy_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73a200a74d4860c797cb572a2e6b5f8b6df79e76de2026bf94584695d9c2d3c1
description: Appointment Bundle Policies have the following fields.
products:
  - Field Service
release: "264"
---
# Appointment Bundle Policy Fields

Appointment Bundle Policies have the following fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

 
| Field Name | Description |
| --- | --- |
| Allow Scheduling Dependencies in Bundle | This field is reserved for future use. |
| Automatic Bundling | Indicates if the policy is relevant for automatic bundling. |
| Bundle End Time Field Name | If IsTimeCalcByBundleDurationField is true, this field represents the name of the field used for entering the end time of the bundle. |
| Bundle Start Time Field Name | If IsTimeCalcByBundleDurationField is true, this field represents the name of the field used for entering the start time of the bundle. |
| Constant Time Value | If IsTimeCalcByBundleDurationField is true, this field represents the total time of the bundle as a preset constant value. |
| Filter Criteria | The active recordset filter criteria used for the bundle members. Only service appointments that meet the criteria can be bundled. |
| Limit Amount of Bundle Members | The maximum number of bundle members that can be included in a bundle. |
| Limit Duration of Bundle | The maximum duration of a bundle. |
| Manual Bundling | Indicates if the policy is relevant for manual bundling. The default value is ‘false’. |
| Name | Name of the bundle policy. |
| Owner | ID of the owner of this object. |
| Priority | The priority level that this bundle policy should be given when the bundle policies are analyzed using the automatic mode. |
| Time Calculation by Bundle Duration Field | Indicates if the bundle’s duration is validated. If true, the bundle’s start time is subtracted from the bundle’s end time. If the result is a negative value, it uses the entered ConstantTimeValue as the bundle duration. The default value is ‘false’. |

#### See Also

- [Create an Appointment Bundle Policy](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_bundle_policy.htm&release=264.0.0&type=5 "Use the default policy, or create multiple policies. You can use the policies for manual bundling, automatic bundling, or both.")