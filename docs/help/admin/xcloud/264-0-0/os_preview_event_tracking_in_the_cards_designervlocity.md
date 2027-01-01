---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0c9290c478c866d3dfcc1916903965064fb57a167e5f049afe91687dba194fa
title: Preview Event Tracking in the Cards Designer (Omnistudio for Managed Packages) (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_preview_event_tracking_in_the_cards_designervlocity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_preview_event_tracking_in_the_cards_designervlocity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b817147e0e284380569f67b2e91eac3336954c82d1c9ca3a0cd80848d1f7f14
description: For the managed package runtime, typically, administrators who are tracing Cards Framework triggers want to track only runtime events. The Cards Framework includes a Track.CardPreview trigger for Card Designer Preview tracking entries, which you can disable to screen out preview events.
products:
  - Omnistudio
release: "264"
---
# Preview Event Tracking in the Cards Designer (Omnistudio for Managed Packages) (Managed Package)

For the managed package runtime, typically, administrators who are tracing Cards Framework triggers want to track only runtime events. The Cards Framework includes a `Track.CardPreview` trigger for Card Designer Preview tracking entries, which you can disable to screen out preview events.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

This topic applies if you use Omnistudio for Managed Packages.

If your org doesn’t include the `Track.CardPreview` trigger, you can create it.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d307372e57">
            <p style="margin-bottom:0;">Track.CardPreview trigger state in Custom Settings Trigger Setup</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d307372e63">
            <p style="margin-bottom:0;">Tracking entries generated for the Card Designer Preview</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Track.CardPreview trigger state in Custom Settings Trigger Setup" class="slds-cell-wrap" style="vertical-align:top;" headers="d307372e57 ">
            <p style="margin-bottom:0;">Absent</p>
          </td>

          <td data-label="Tracking entries generated for the Card Designer Preview" class="slds-cell-wrap" style="vertical-align:top;" headers="d307372e63 ">
            <p style="margin-bottom:0;">No</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Track.CardPreview trigger state in Custom Settings Trigger Setup" class="slds-cell-wrap" style="vertical-align:top;" headers="d307372e57 ">
            <p style="margin-bottom:0;">Present, but off</p>
          </td>

          <td data-label="Tracking entries generated for the Card Designer Preview" class="slds-cell-wrap" style="vertical-align:top;" headers="d307372e63 ">
            <p style="margin-bottom:0;">No</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Track.CardPreview trigger state in Custom Settings Trigger Setup" class="slds-cell-wrap" style="vertical-align:top;" headers="d307372e57 ">
            <p style="margin-bottom:0;">Present, but the <code>Track.CardFramework</code>
              trigger is absent or off</p>
          </td>

          <td data-label="Tracking entries generated for the Card Designer Preview" class="slds-cell-wrap" style="vertical-align:top;" headers="d307372e63 ">
            <p style="margin-bottom:0;">No</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Track.CardPreview trigger state in Custom Settings Trigger Setup" class="slds-cell-wrap" style="vertical-align:top;" headers="d307372e57 ">
            <p style="margin-bottom:0;">On, and the <code>Track.CardFramework</code> trigger
              is also on</p>
          </td>

          <td data-label="Tracking entries generated for the Card Designer Preview" class="slds-cell-wrap" style="vertical-align:top;" headers="d307372e63 ">
            <p style="margin-bottom:0;">Yes</p>
          </td>

        </tr>
      </tbody>
    </table>