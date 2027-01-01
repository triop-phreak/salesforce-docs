---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4c21c913d1bd6a19d85a68ee09bffe9bb81c9a95ec8c0bc9643d28198d9503b
title: How Dynamic Text in Custom Labels Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_timeline_how_dynamic_text_in_custom_labels_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_how_dynamic_text_in_custom_labels_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c9af5ce41e40fc9a766c6661f91f93954994c9bbf3474138d80f011221f07b4
description: Configure placeholder fields in your custom labels to determine what information appears for each activity in the Activity Timeline. Use a combination of custom labels, activity settings, and specific field values to control the dynamic text displayed in activity headers and bodies
products:
  - Life Sciences
release: "264"
---
# How Dynamic Text in Custom Labels Works

Configure placeholder fields in your custom labels to determine what information appears for each activity in the Activity Timeline. Use a combination of custom labels, activity settings, and specific field values to control the dynamic text displayed in activity headers and bodies

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

To customize the display text, understand how the activity rollup setting affects your labels. This section explains the logic for how placeholder values are replaced in your custom labels.

## How Activity Rollup Affects Placeholders

The number of available placeholders in a custom label depends on whether you roll up Healthcare Professional (HCP) activities to the Healthcare Organization (HCO) account.

- When activity rollup is enabled: Custom labels can have up to two placeholders ({0} and {1}) for all standard activities.
- When activity rollup is disabled: Custom labels for Inquiry, Life Science Email, Assessment Task, and Survey Response activities can have only one placeholder ({0}).

To learn more about Activity Rollup, see [Understanding Activity Rollup for HCOs](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_activity_rollup.htm&language=en_US).

## How Placeholder Fields Are Populated

The custom label used and the value that replaces its first parameter vary based on the activity type and the rollup configuration.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49898e99">Activity Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49898e102">Rollup Status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49898e105">custom label used</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49898e108">first parameter is replaced with</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Activity Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d49898e99 ">Inquiry, Life Science Email, and Assessment Task</td>

            <td data-label="Rollup Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d49898e102 ">Roll up HCP activities to the HCO account is enabled.</td>

            <td data-label="custom label used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49898e105 ">Rolled-Up Activity Header</td>

            <td data-label="first parameter is replaced with" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d49898e108 ">The value of this field: Field to Display in Header.</td>

          </tr>
          <tr class="">
            <td data-label="Rollup Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d49898e102 ">Roll up HCP activities to the HCO account is disabled.</td>

            <td data-label="custom label used" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d49898e105 ">Activity Header</td>

          </tr>
          <tr class="">
            <td data-label="Activity Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d49898e99 ">Survey Response</td>

            <td data-label="Rollup Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d49898e102 ">Roll up HCP activities to the HCO account is enabled.</td>

          </tr>
          <tr class="">
            <td data-label="Rollup Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d49898e102 ">Roll up HCP activities to the HCO account is disabled.</td>

          </tr>
          <tr class="">
            <td data-label="Activity Type" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d49898e99 ">Visit</td>

            <td data-label="Rollup Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d49898e102 ">Show territory setting and Roll up HCP activities to the HCO account are both
              enabled.</td>

            <td data-label="first parameter is replaced with" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d49898e108 ">The name of the user who created the visit.</td>

          </tr>
          <tr class="">
            <td data-label="Rollup Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d49898e102 ">Show territory setting is enabled but Roll up HCP activities to the HCO account
              is disabled.</td>

          </tr>
          <tr class="">
            <td data-label="Rollup Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d49898e102 ">Show territory setting and Roll up HCP activities to the HCO account are both
              disabled.</td>

            <td data-label="first parameter is replaced with" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d49898e108 ">The value of this field: Field to Display in Header.</td>

          </tr>
          <tr class="">
            <td data-label="Rollup Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d49898e102 ">Show territory setting is disabled but Roll up HCP activities to the HCO
              account is enabled.</td>

            <td data-label="custom label used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49898e105 ">Rolled-Up Activity Header</td>

          </tr>
        </tbody>
      </table>

The first parameter of custom labels for Link Text for Body is replaced by the Body Text Field value. If there’s no value for Link Text for Body field, the Body Text Field value is used as the link text. For Life Science Email, the Link Text for Body is always replaced by the Body Text Field.

## Second Parameter Usage

The custom label's second parameter ({1}) is typically used to provide account or territory context. The value used depends on these specific activity conditions:

- Inquiry and Assessment Task: {1} is replaced with the Account Name.
- Visits: If Show Territory is enabled, {1} displays the associated territory. If Show Territory disabled, it displays the Account Name.
- Life Science Email: {1} displays the Email Sender unless the status is Opened or Closed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note

If Roll up HCP activities to the HCO account is enabled, and Field to Display in Header is empty, the second parameter's value is displayed as the first parameter, and the second parameter becomes null.

If a visit has a parent visit associated with it, the visit link in the activity timeline redirects users to the parent visit record.