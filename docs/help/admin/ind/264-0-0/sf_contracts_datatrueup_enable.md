---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e764340cd3e8a99b506c0318bc236ae30e023963e7e1a127ec0d3d63ade66ab
title: Enable Data True-Up
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_datatrueup_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_datatrueup_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11b51333f44999bab0f142fead1293260b7aafa2b9e7021bf1dc59cfc9809167
description: Turn on the Data True-Up feature in Setup to allow document and record sync, and provide Field-Level Security (FLS) access to specific fields.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Enable Data True-Up

Turn on the Data True-Up feature in Setup to allow document and record sync, and provide Field-Level Security (FLS) access to specific fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31508e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31508e74 ">To enable Data True-Up setting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31508e74 ">CLM Admin</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_important.png)

Important Users in your org must have FLS access to specific fields in the ContentLink and ContentSource objects. Without this access, the Data True-up feature won’t work and check-in process will fail.

1. From Setup, in the Quick Find box, enter Document Generation, and then select **General Settings**.
2. Turn on Data True-up.
3. Add FLS access as Visible and Read-only to these fields in the ContentLink and ContentSource objects.
    1. Update these ContentLink fields: UpdatedContent, LastCntntUpdateDateTime, and Status.
    2. Update these ContentSource fields: RelatedObjectApiName, RelatedFieldApiName, ExtractDataMapperName, TransformDataMapperName, ExtractDataMapperInput, and RelatedRecordIdentifier.
4. Assign standard object permissions for ContentLink and ContentSource objects at the profile level.

#### See Also

- [Set Field-Level Security for a Field on All Profiles](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&type=5&utm_source=chatgpt.com&language=en_US)
- [Edit Object Permissions in Profiles](https://help.salesforce.com/s/articleView?id=platform.perm_sets_object_perms_edit.htm&type=5&utm_source=chatgpt.com&language=en_US)