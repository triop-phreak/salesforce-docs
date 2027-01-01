---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a84f67e851491895289a1859bf9cb1f7347ff240f23fdd316e7c4bd214e967ec
title: Service Providers for Remote Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_remote_engagement_service_providers_comparison.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_service_providers_comparison.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01b193461544f74d8b6121bd892ec0a4823dc5ab78f4d02f5372a31f2b7b8e15
description: Review the benefits of Twilio and Microsoft Teams to select the right collaboration platform for remote engagement sessions. Make an informed decision based on your compliance requirements, tracking needs, and collaboration preferences. To provide flexibility for your field teams, use both Twilio and Microsoft Teams as service providers.
products:
  - Life Sciences
release: "264"
---
# Service Providers for Remote Engagement

Review the benefits of Twilio and Microsoft Teams to select the right collaboration platform for remote engagement sessions. Make an informed decision based on your compliance requirements, tracking needs, and collaboration preferences. To provide flexibility for your field teams, use both Twilio and Microsoft Teams as service providers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Service Provider Selection

Life Sciences Customer Engagement supports using multiple service providers for video calls, such as Twilio and Microsoft Teams. For each service provider that you plan to use, create separate visit channels and define the unique meeting invitations and settings.

When planning a visit, your sales reps can select the appropriate channel depending on the visit objectives and the needs of the HCP or HCO. Having different service providers is useful when your organization:

- Uses different providers across regions or institutions
- Manages phased transitions between platforms
- Accommodates diverse IT policies across environments
- Supports hybrid engagement strategies with HCPs

## Common Features

Twilio and Microsoft Teams share these common features as service providers for remote sessions.

- You provide your own license for the platform.
- You can use Life Sciences email templates to send invitation emails for remote sessions.
- Sales reps schedule, manage, and start remote sessions directly from Life Sciences Customer Engagement.

With Twilio, remote sessions are supported in the Life Sciences Cloud mobile app and on the desktop site. With Microsoft Teams, remote sessions are supported only in the mobile app on iPad.

## Service Provider Capabilities

Each service provider offers different capabilities for remote interactions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:40%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d174952e120">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d174952e123">Twilio</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d174952e126">Microsoft Teams</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d174952e120 ">Field User Experience</td>

            <td data-label="Twilio" class="slds-cell-wrap" style="vertical-align:top;" headers="d174952e123 ">Field users conduct the remote session and share content entirely in the Life
              Sciences Cloud mobile app or the desktop site.</td>

            <td data-label="Microsoft Teams" class="slds-cell-wrap" style="vertical-align:top;" headers="d174952e126 ">Field users navigate between the Life Sciences Cloud mobile app and Microsoft
              Teams to conduct remote sessions and share approved content.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d174952e120 ">HCP Experience</td>

            <td data-label="Twilio" class="slds-cell-wrap" style="vertical-align:top;" headers="d174952e123 ">HCPs join remote sessions by using a secure link to access an Experience Cloud
              portal in their web browser. They don't need to install an app.</td>

            <td data-label="Microsoft Teams" class="slds-cell-wrap" style="vertical-align:top;" headers="d174952e126 ">
              <p>HCPs join remote sessions in Microsoft Teams from the app or from their web
                browser. On their mobile devices, they often download the Microsoft Teams
                app.</p>
              <p style="margin-bottom:0;">Microsoft Teams provides familiar collaboration tools, such as chat and
                raise hand.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d174952e120 ">Content Control and Screen Sharing</td>

            <td data-label="Twilio" class="slds-cell-wrap" style="vertical-align:top;" headers="d174952e123 ">
              <p>Field users can share only approved content by using the presentation player.
              </p>
              <p>On the Chrome and Edge browsers, participants can see only the presentation.
                Other windows, such as the Visit Engagement page, signature page, and device
                notifications, aren't shared.</p>
              <p style="margin-bottom:0;">On the Safari and Firefox browsers,
                participants can see the host's full browser.</p>
            </td>

            <td data-label="Microsoft Teams" class="slds-cell-wrap" style="vertical-align:top;" headers="d174952e126 ">Field users have unrestricted access to share their entire screen. They can
              present any content on their device.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d174952e120 ">Tracking and Analytics</td>

            <td data-label="Twilio" class="slds-cell-wrap" style="vertical-align:top;" headers="d174952e123 ">Life Sciences Customer Engagement captures presentation metrics and device data
              for each participant who joins the remote session.</td>

            <td data-label="Microsoft Teams" class="slds-cell-wrap" style="vertical-align:top;" headers="d174952e126 ">Life Sciences Customer Engagement captures presentation metrics only for the
              parent account, similar to face-to-face visits.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d174952e120 ">Remote Signatures</td>

            <td data-label="Twilio" class="slds-cell-wrap" style="vertical-align:top;" headers="d174952e123 ">
              <p>Field users request signatures for consent, products, and samples from the
                remote session window.</p>
              <p style="margin-bottom:0;">HCPs review requests and provide signatures
                immediately.</p>
            </td>

            <td data-label="Microsoft Teams" class="slds-cell-wrap" style="vertical-align:top;" headers="d174952e126 ">Remote signatures aren't supported for Microsoft Teams.</td>

          </tr>
        </tbody>
      </table>