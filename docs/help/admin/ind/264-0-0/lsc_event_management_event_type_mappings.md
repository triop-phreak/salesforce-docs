---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4916f280262f3d851554d20bcfa8040dc2ce1ffd21607103cdd9ad15964ee70e
title: Event Type Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_event_type_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_event_type_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5106020f7111d5e6060888a90bf2eb8c94b2e7cba434496fe9c3d06111d18385
description: Streamline event workflows by mapping managed event record types to managed event types. When users select a record type during Managed Event record creation, the system automatically populates the Managed Event Type lookup field, eliminating redundant data entry.
products:
  - Life Sciences
release: "264"
---
# Event Type Mappings

Streamline event workflows by mapping managed event record types to managed event types. When users select a record type during Managed Event record creation, the system automatically populates the Managed Event Type lookup field, eliminating redundant data entry.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Considerations

- Managed Event record types that aren’t mapped to a managed event type follow the standard event creation process, in which the Managed Event Type lookup field is manually selected.
- This setting doesn’t have any direct UI impact. The Managed Event Type field is populated in the backend. To prepare for this automatic population, remove the Managed Event Type field from the Managed Event’s page layout. See [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).
- The record type must be valid for the Managed Event object.
- Each record type maps to only one event type.

## Prerequisites for Using Event Type Mappings

- Make sure you configure the following.
    - Create record types for the Managed Event object.
    - Create Managed Event Type records.

## Enable Event Type Autopopulation Settings

To use event type mappings to dynamically update the Managed Event Type field in a Managed Event record, turn on the Autopopulate Managed Event Type in Managed Event Records toggle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d124461e140">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124461e140 ">To enable setup toggles:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124461e140 ">Life Sciences Commercial Admin permission set </td>

              </tr>
            </tbody>
          </table>

1. From Setup, use the Quick Find box to find and select **Life Sciences for Customer Engagement Setup**.
2. In the Configure Event Management for Customer Engagement section, turn on Autopopulate Managed Event Type in Managed Event Records.

## Map a Managed Event Type to a Managed Event Record Type

Create mappings between managed event record types and managed event types. Each record type-event type mapping must be unique. This setting ensures that when you create a Managed Event record, the Managed Event Type field is automatically populated based on the Managed Event record type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d124461e216">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124461e216 ">To create record type-event type mappings:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124461e216 ">Life Sciences Commercial Admin permission set</td>

              </tr>
            </tbody>
          </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Make sure you remove the Managed Event Type field from the page layout.

1. From the App Launcher, find and select **Admin Console**.
2. Select the Event Management tile.
3. In the left navigation pane, select **Event Type Mappings**.
4. Click **New**.
5. Select a managed event record type.
6. Select a Managed Event Type record.
7. Select **Active**.
8. Save your changes.