---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81dbfcc7e00e335e54e4fb90e5f42613435fa8579a277bcd1349834b181138d4
title: openDistributedMarketing(config)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/distributed-marketing/reference-lightning-distributed-marketing-open.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-distributed-marketing-open.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32c5e80711f33c9adfb2829484ff0ecb08e46ef5a5f32ed51d518ac122e1f1ae
products:
  - Salesforce Platform
---
# `openDistributedMarketing(config)`

Launches the Distributed Marketing modal, containing the audience, campaign, or flow that you supply. The method opens the multi-step Distributed Marketing wizard, which includes these steps shown in order of appearance:

- Campaign
- Audience
- Personalize
- Preview & Send

The `lightning/distributedMarketing` module re-exports the static method on the internal `DiscoModal` component.

## Syntax

```typescript
import { openDistributedMarketing } from 'lightning/distributedMarketing';
openDistributedMarketing(config: DmLauncherConfig): void
```

The method opens the modal and returns `void`. It throws a `DiscoError` synchronously if the configuration fails validation. See [Error Handling](#error-handling).

## Parameters

The method accepts a single `config` object of type `DmLauncherConfig` with these parameters.

| Parameter               | Type       | Required | Description                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------------------- | ---------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `audience`              | `string[]` | Yes      | A non-empty array of Salesforce record IDs that seeds the Distributed Marketing audience. Each ID must be a valid 15- or 18-character ID for a Contact, Lead, Prospect, or CampaignMember. You can mix types within the array as long as each ID resolves to one of these sObjects.                                                                                                                                   |
| `campaignId`            | `string`   | No       | A valid Campaign ID. When provided, the Campaign Picker is pre-filtered to this campaign, which saves the user from searching for it. Required when `flowId` is provided.                                                                                                                                                                                                                                             |
| `flowId`                | `string`   | No       | A valid flow definition ID. When provided, the modal fetches the flow directly and bypasses campaign and flow discovery in the Campaign Picker. You must provide `campaignId` with `flowId`. Passing `flowId` without `campaignId` throws an error. Use `flowId` when the specified campaign has multiple flows. If you don't pass a `flowId`, the modal doesn't auto-select a flow, and the user picks one manually. |
| `skipAudienceSelection` | `boolean`  | No       | When `true`, the Audience Picker step is skipped and the modal uses the supplied `audience` as-is. Because the audience can't be edited in the modal when this option is set, `audience` must be non-empty. Defaults to `false`.                                                                                                                                                                                      |
| `actionableListId`      | `string`   | No       | A valid actionable list Id. When provided, the modal sends to the whole list. List must be under the max list size, currently 2000.                                                                                                                                                                                                                                                                                   |
| `defaultContent`        | `string`   | No       | Omitted or 'LastSent' (default): Load the last published content for the selected template. 'None': start from the base template                                                                                                                                                                                                                                                                                      |

## Validation Rules

The method enforces these rules synchronously, before the modal opens.

- The `config` object must be provided.
- `audience` must be an array with at least one element.
- Every `audience` ID must be a syntactically valid Salesforce ID whose key prefix maps to a Contact, Lead, Prospect, or CampaignMember.
- `campaignId`, when provided, must be a valid Campaign ID.
- `flowId`, when provided, requires `campaignId` and must be a valid flow definition ID.
- When `skipAudienceSelection` is `true`, `audience` must still be non-empty. Otherwise, validation surfaces an error.
- `actionableListId`, when provided, must be a syntactically valid Salesforce Id. `audience` must not be provided when `actionableListId` is. `skipAudienceSelection` is ignored.
- `defaultContent` accepts `'LastSent'` or `'None'`. When omitted, defaults to `'LastSent'`.

## Modal Configuration

The modal builds its step list dynamically, based on the configuration that you pass in.

| Configuration                                                               | Steps shown                                                                                     |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `audience` only                                                             | Campaign Picker → Audience Picker → Personalize → Preview & Send                                |
| `audience` and `campaignId` (campaign has one flow)                         | Audience Picker → Personalize → Preview & Send                                                  |
| `audience` and `campaignId` (campaign has two or more flows)                | Campaign Picker (pre-filtered) → Audience Picker → Personalize → Preview & Send                 |
| `audience` and `campaignId` with `flowId`                                   | Audience Picker → Personalize → Preview & Send (Campaign Picker skipped; flow loaded directly)  |
| `audience` and `skipAudienceSelection: true`                                | Campaign Picker → Personalize → Preview & Send (Audience Picker skipped)                        |
| `audience` and `campaignId` with `flowId` and `skipAudienceSelection: true` | Personalize → Preview & Send                                                                    |
| `actionableListId`                                                          | Same permutations as `audience` except no audience picker                                       |
| `defaultContent`                                                            | Independent of other params. Only affects content initially selected for the selected template. |

**note:** The Audience Picker step is currently available only for campaigns. To include it, pass a `campaignId` in the config. If your component is on a campaign record page, the `campaignId` isn't provided automatically—read the campaign's `recordId` from the record context and pass it as `campaignId`. For more information, see [Use Record Context in a Lightning Web Component](https://developer.salesforce.com/docs/platform/use/use-record-context.md). Otherwise, the Audience Picker step isn't included in the modal's steps.

## Usage

`openDistributedMarketing` is an imperative function, not a `@wire` adapter. Call it in response to a user action.

Launch the modal with only an audience.

```javascript
import { openDistributedMarketing } from "lightning/distributedMarketing";

openDistributedMarketing({
  audience: ["003xx0000001abcAAA", "00Qxx0000001xyzAAA"],
});
```

Pre-filter to a campaign.

```javascript
openDistributedMarketing({
  audience: contactIds,
  campaignId: "701xx0000000001AAA",
});
```

Launch directly into a specific flow.

```javascript
openDistributedMarketing({
  audience: contactIds,
  campaignId: "701xx0000000001AAA",
  flowId: "300xx0000000001AAA",
});
```

Skip the Audience Picker step for a mass action, such as a list view action.

```javascript
openDistributedMarketing({
  audience: selectedCampaignMemberIds,
  skipAudienceSelection: true,
});
```

## Error Handling

All validation errors are thrown synchronously as `DiscoError` instances before the modal opens. Two error names are used.

| Error Name                   | Thrown When                                                                                                                |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `MISSING_REQUIRED_PARAMETER` | The `config` object itself is missing.                                                                                     |
| `INVALID_PARAMETER`          | Any other validation failure occurs. Multiple failures are concatenated into a single message, separated by a pipe (`\|`). |

Wrap the call in a `try` and `catch` block when the configuration is derived from dynamic or untrusted input.

```javascript
try {
  openDistributedMarketing(config);
} catch (e) {
  // e.name: 'MISSING_REQUIRED_PARAMETER' | 'INVALID_PARAMETER'
  // e.message: human-readable, pipe-separated list of validation failures
  console.error("DM launch failed:", e);
}
```

## Example

This sample launcher component shows a single button. When a user clicks it, the component launches the Distributed Marketing modal with up to 2,000 campaign members from a specific campaign, pre-filters by that campaign, and skips the Audience Picker step.

Because the component passes a `campaignId` filter and the example campaign has only one flow, the single flow is auto-selected and the Campaign Picker step is skipped. The Audience Picker step is created in the modal steps, but `skipAudienceSelection` advances past it automatically. Users can go back and adjust their audience. As configured, the button advances the modal directly to the Personalize step.

The HTML template renders the launch button.


```html
<!-- myComponent.html -->
<template>
  <div class="slds-p-around_medium">
    <lightning-button
      variant="brand"
      label="Launch DM"
      title="Launch DM"
      stretch
      onclick={handleLaunch}
    >
      Launch DM (via public API)
    </lightning-button>
  </div>
</template>
```

To query campaign members for the target campaign, use the `lightning/graphql` adapter. This example queries up to 2,000 campaign members, and passes the campaign member IDs to `openDistributedMarketing` when the user clicks the button.

```javascript
// myComponent.js
import { LightningElement, wire } from "lwc";
import { graphql, gql } from "lightning/graphql";
import { openDistributedMarketing } from "lightning/distributedMarketing";

const CAMPAIGN_MEMBER_QUERY = gql`
  query getCampaignMembers {
    uiapi {
      query {
        CampaignMember(where: { CampaignId: { eq: "701xx000003GaNPAA0" } }, first: 2000) {
          edges {
            node {
              Id
            }
          }
        }
      }
    }
  }
`;

export default class MyCustomComponent extends LightningElement {
  campaignMemberIds = [];

  @wire(graphql, { query: CAMPAIGN_MEMBER_QUERY })
  wiredCampaignMembers({ data, errors }) {
    if (data) {
      const edges = data?.uiapi?.query?.CampaignMember?.edges ?? [];
      this.campaignMemberIds = edges.map((edge) => edge.node.Id);
    }
    if (errors) {
      console.error("GraphQL CampaignMember error:", errors);
    }
  }

  handleLaunch() {
    try {
      openDistributedMarketing({
        audience: this.campaignMemberIds,
        campaignId: "701xx000003GaNPAA0",
        skipAudienceSelection: true,
      });
    } catch (error) {
      console.error("Error launching DM modal:", error);
    }
  }
}
```

The `js-meta.xml` file exposes the component for Lightning record pages, Experience Cloud site pages, and Flow screens. For more information, see [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference-configuration-tags.md).

```xml
<!-- myComponent.js-meta.xml -->
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>66.0</apiVersion>
  <isExposed>true</isExposed>
  <targets>
    <target>lightning__RecordPage</target>
    <target>lightningCommunity__Default</target>
    <target>lightningCommunity__Page</target>
    <target>lightning__FlowScreen</target>
  </targets>
</LightningComponentBundle>
```
