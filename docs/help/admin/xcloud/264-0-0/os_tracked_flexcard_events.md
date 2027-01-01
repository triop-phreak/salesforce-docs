---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4540cebcd9b353bd59194029933e9a623d63303b00b8544ab500af3c37a3b14d
title: Tracked Flexcard Events (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_tracked_flexcard_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_tracked_flexcard_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 687241d68120bcc08dc27ab911b6b36bede607874ff46622d66300cbb99587f5
description: For the managed package runtime, Flexcards support tracking Card Load, Card Unload, and State Load events from parent and Child Flexcards, and the UI Action event from the Action element.
products:
  - Omnistudio
release: "264"
---
# Tracked Flexcard Events (Managed Package)

For the managed package runtime, Flexcards support tracking Card Load, Card Unload, and State Load events from parent and Child Flexcards, and the UI Action event from the Action element.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The following table lists tracked events and their available OmniAnaltics Keys. See [Event Tracking Data for Cards Framework (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_event_tracking_data_for_cards_framework.htm&release=264.0.0&type=5 "For the managed package runtime, for the Cards Framework, events tracked are OmniAnalytics Card Events, initTracking, initCardFramework, initLayout, selectCard, performAction, trackField, and Resolution.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

Keys with **ActionContainer** prefix always represents the root card. Keys with Card prefix refers to the current card. Keys with **ParentCard** prefix refers to the immediate parent.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64844e68">
            <p style="margin-bottom:0;">Event</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64844e74">
            <p style="margin-bottom:0;">Event Type</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64844e80">
            <p style="margin-bottom:0;">OmniAnalytics Keys Available</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d64844e68 ">
            <p style="margin-bottom:0;">Card Load</p>
          </td>

          <td data-label="Event Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d64844e74 ">
            <p style="margin-bottom:0;">Card</p>
          </td>

          <td data-label="OmniAnalytics Keys Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d64844e80 ">
            <ul>
              <li>
                <p>The ActionContainer keys are always available.</p>
              </li>

              <li>
                <p>The ParentCard keys and Card keys are only available for child
                  card.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d64844e68 ">
            <p style="margin-bottom:0;">Card Unload</p>
          </td>

          <td data-label="Event Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d64844e74 ">
            <p style="margin-bottom:0;">Card</p>
          </td>

          <td data-label="OmniAnalytics Keys Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d64844e80 ">
            <ul>
              <li>
                <p>The ActionContainer keys are always available.</p>
              </li>

              <li>
                <p>The ParentCard keys and Card keys are only available for child
                  card.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d64844e68 ">
            <p style="margin-bottom:0;">State Load</p>
          </td>

          <td data-label="Event Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d64844e74 ">
            <p style="margin-bottom:0;">Card</p>
          </td>

          <td data-label="OmniAnalytics Keys Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d64844e80 ">
            <ul>
              <li>
                <p>The Card keys along-with ActionContainer keys are always
                  available.</p>
              </li>

              <li>
                <p>The ParentCard keys are not available.</p>
              </li>

            </ul>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                  <p>Example: If a card has a single state but has 3 records for that state,
                    loading of that card includes 1 Card Load event and 3 State Load
                    events.</p>
                </div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d64844e68 ">
            <p style="margin-bottom:0;">UI Action</p>
          </td>

          <td data-label="Event Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d64844e74 ">
            <p style="margin-bottom:0;">Click</p>
          </td>

          <td data-label="OmniAnalytics Keys Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d64844e80 ">
            <ul>
              <li>
                <p>The Card keys along-with ActionContainer keys are always
                  available.</p>
              </li>

              <li>
                <p>The ParentCard keys are not available.</p>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

- **[Track Custom Data on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_track_custom_data_on_a_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, track custom data to publish with OmniAnalytics. The tracked information is sent from the Flexcard element to the Vlocity Tracking Service which is then published by OmniAnalytics.