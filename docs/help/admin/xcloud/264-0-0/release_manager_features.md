---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85e8dc3e266d0b81113d002a3599e6724d7ed51a472389785fc38a356e3b930e
title: Manage Channel Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/release_manager_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.release_manager_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7441d4f6ded0ef89af0ed035195515657ead25df5abd551ce6955673ce215c81
description: Preview and test features that are in active development in the Dev channel, which is available in sandboxes. You get to try out new features before their wider release, provide feedback, and help shape the product roadmap.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Manage Channel Features

Preview and test features that are in active development in the Dev channel, which is available in sandboxes. You get to try out new features before their wider release, provide feedback, and help shape the product roadmap.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34253e58">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34253e58 ">To turn on SRM channel features:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34253e58 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

Features in the Dev channel can be available as a pilot, developer preview, beta, or generally available.

## Dev Channel Features

The Dev channel includes these features:

Dynamic Lists (Developer Preview)

Handle massive amounts of data without slowing down your web browser. Whether you’re showing 50 or 5,000 items, dynamic lists use virtualization to render items as you scroll for a smooth user experience. For more information, see the [Lightning Component Reference](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/).

Right-to-Left (RTL) Improvements

Enjoy better RTL support in Lightning Experience for orgs that use an RTL language like Arabic or Hebrew. RTL fixes across many product areas include replacing directional CSS properties with logical equivalents, such as replacing `margin-left` and `margin-right` to `margin-inline-start` and `margin-inline-end`.

Internal Method Changes in Base Components

Improve component security and encapsulation by restricting access to internal logic. This effort aligns with modern web standards and doesn't impact the public API of the base components. In Summer ‘26, these components start using private methods: `lightning-progress-indicator`, `lightning-progress-ring`, `lightning-progress-step`, and `lightning-spinner`.

## Feature Overrides

Certain features provide override options for you to explicitly disable or enable the feature. Feature overrides are available for the Dev channel only. You can use the default enablement option or choose to override it.

Consider these feature override guidelines for the Dev channel.

- Default: Salesforce controls the availability of the feature.
- Enabled: The feature is always available, regardless of Salesforce’s configuration.
- Disabled: The feature isn’t available, regardless of Salesforce’s configuration.