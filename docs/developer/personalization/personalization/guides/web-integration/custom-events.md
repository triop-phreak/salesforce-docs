---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: faa8d415b283c7638989d1259033a4c2dfb16b4275470cacdadff718a471701b
title: Custom Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/web-integration/custom-events.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/custom-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5db760428c6b17aa0ed4b805e3d337fa9ff4249a333a1efb402fc8d723fe06b8
products:
  - Salesforce Personalization
---
# Custom Events

The Salesforce Interactions SDK and the Personalization module feature several built-in [CustomEvents](https://developer.mozilla.org/en-US/docs/Web/API/CustomEvent) that you can use to bind listeners specific to the Web SDK. You can find the data passed by these CustomEvents in the `detail` property of the event object passed to a listener's callback function.

## List of Custom Events

The Salesforce Interactions SDK and Personalization module provide the following built-in custom CustomEvents in each of the namespaces.

```javascript
SalesforceInteractions.mcis.CustomEvents = {
  OnEventResponse: "mcis:onEventResponse",
  OnBeforeEventSend: "mcis:onBeforeEventSend",
  OnStatSend: "mcis:onStatSend",
  OnTemplateDisplayEnd: "mcis:onTemplateDisplayEnd",
  OnInit: "mcis:onInit",
};

SalesforceInteractions.CustomEvents = {
  OnBeforeEventSend: "interactions:onBeforeEventSend",
  OnClearPersistedIdentities: "interactions:onClearPersistedIdentities",
  OnConsentRevoke: "interactions:onConsentRevoke",
  OnException: "interactions:onException",
  OnInit: "interactions:onInit",
  OnInitSitemap: "interactions:onInitSitemap",
  OnPageMatchStatusUpdated: "interactions:onPageMatchStatusUpdated",
  OnResetAnonymousId: "interactions:onResetAnonymousId",
  OnSetAnonymousId: "interactions:onSetAnonymousId",
  OnShutDown: "interactions:onShutDown",
  OnClearCookie: "interactions:onClearCookie",
};
```

```javascript
Evergage.CustomEvents = {
  OnEventResponse: "evergage:onEventResponse",
  OnEventSend: "evergage:onEventSend",
  OnStatSend: "evergage:onStatSend",
  OnException: "evergage:onException",
  OnTemplateDisplayEnd: "evergage:onTemplateDisplayEnd",
  OnPageMatchStatusUpdated: "evergage:onPageMatchStatusUpdated",
  OnInit: "evergage:onInit",
  OnInitSitemap: "evergage:onInitSitemap",
  OnShutDown: "evergage:onShutDown",
  OnConsentRevoke: "evergage:OnConsentRevoke",
};
```

## Example Usage

The following code sample depicts how you can use an `mcis:onStatSend` or `evergage:onStatSend` CustomEvent to dispatch a CustomEvent whenever a campaign stat is logged and sent via `Evergage.sendStat`.

```javascript
document.addEventListener(SalesforceInteractions.mcis.CustomEvents.OnStatSend, (domEvent) => {
  console.log(domEvent.detail.campaignStat.stat); // will log "Impression" after the `sendStat` call below
});

const stat = {
  experienceId: "test",
  control: false,
  stat: "Impression",
};

SalesforceInteractions.mcis.sendStat({ campaignStats: [stat] });
```

```javascript
document.addEventListener(Evergage.CustomEvents.OnStatSend, (domEvent) => {
  console.log(domEvent.detail.campaignStat.stat); // will log "Impression" after the `sendStat` call below
});

const stat = {
  experienceId: "test",
  control: false,
  stat: "Impression",
};

Evergage.sendStat({ campaignStats: [stat] });
```

---

## Specifications

### OnEventResponse

The `mcis:onEventResponse` or `evergage:onEventResponse` CustomEvent is dispatched whenever an [Event API](https://developer.salesforce.com/docs/marketing/personalization/event-api/event-api.md) request returns a response. This CustomEvent contains the `actionEvent` payload sent to the Event API and any returned campaign data, such as the names and IDs of campaigns and experiences.

The `OnEventResponse` CustomEvent contains the following `detail`.

```typescript
detail: {
    response: ActionEventResponse,
    actionEvent: ActionEvent | undefined
}
```

#### ActionEventResponse

The `ActionEventResponse` object has the following structure.

```typescript
{
  campaignResponses: CampaignResponse[],
  compiledCampaignTemplates: any,
  errorCode: number
}
```

#### ActionEvent

The `ActionEvent` object has the following structure.

```typescript
{
  action?: string;
  itemAction?: ItemAction;
  interaction?: Interaction;
  user: UserPayload;
  debug?: DebugPayload;
  account?: AccountPayload;
  consents?: Consent[];
  flags?: FlagsPayload;
  source?: SourcePayload;
  catalog?: CatalogPayload;
  order?: OrderPayload;
  cart?: CartPayload;
  performance?: PerformancePayload;
  explain?: boolean;
  pageView?: boolean;
  time?: number;
}
```

---

### OnEventSend

The `mcis:onBeforeEventSend` or `evergage:onEventSend` CustomEvent is dispatched before an event is sent to Personalization. This CustomEvent has the following structure and contains the `actionEvent` payload to be processed in the event pipeline. Both CustomEvents can be canceled to prevent the event from being sent to Personalization.

```typescript
detail: {
  actionEvent: ActionEvent;
}
```

#### ActionEvent

The `ActionEvent` object has the following structure.

```typescript
{
  action?: string;
  itemAction?: ItemAction;
  interaction?: Interaction;
  user: UserPayload;
  debug?: DebugPayload;
  account?: AccountPayload;
  consents?: Consent[];
  flags?: FlagsPayload;
  source?: SourcePayload;
  catalog?: CatalogPayload;
  order?: OrderPayload;
  cart?: CartPayload;
  performance?: PerformancePayload;
  explain?: boolean;
  pageView?: boolean;
  time?: number;
}
```

The following code example depicts canceling the `OnEventSend` CustomEvent to prevent the event from being sent to Personalization.

```javascript
document.addEventListener(SalesforceInteractions.CustomEvents.mcis.OnBeforeEventSend, (event) => {
  event.preventDefault();
});
```

```javascript
document.addEventListener(Evergage.CustomEvents.OnEventSend, (event) => {
  event.preventDefault();
});
```

---

### OnException

The `interactions:onException` or `evergage:onException` CustomEvent is dispatched when an operation fails and contains information about the error and its context. You can use the `OnException` CustomEvent for debugging and logging runtime errors.

The `OnException` CustomEvent contains the following `detail`.

```typescript
detail: {
    error: Error,
    context: string
}
```

#### Error

The `Error` object has the following structure.

```typescript
{
  stack?: string;
}
```

---

### OnInit

The `mcis:onInit` or `evergage:onInit` CustomEvent is dispatched when the Personalization module of the Salesforce Interactions SDK is initialized. You can use the `OnInit` CustomEvent for debugging [single-page applications (SPA)](https://developer.salesforce.com/docs/marketing/personalization/guide/sitemap-implementation.md#single-page-app-handling) where the beacon and the sitemap usually have to reinitialize without a page load event.

The `OnInit` CustomEvent contains the following `detail`.

```typescript
detail: {
    beaconConfig?: Partial<BeaconConfig>
}
```

**note:** The `BeaconConfig` object contains internal configuration in order for the Web SDK to run properly. Do not reference these fields as they are subject to change.

---

### OnShutDown

The `interactions:onShutDown` or `evergage:onShutDown` CustomEvent is dispatched whenever the Salesforce Interactions Web SDK is shut down and contains the shutdown message with the following `detail`.

```typescript
detail: {
  message: string;
}
```

---

### OnInitSitemap

The `interactions:onInitSitemap` or `evergage:onInitSitemap` CustomEvent is dispatched whenever a sitemap is initialized via the `SalesforceInteractions.initSitemap` or `Evergage.initSitemap` function and contains the following `detail`.

```typescript
detail: {
  sitemapConfig: SiteMapConfig;
}
```

#### SiteMapConfig

The `SiteMapConfig` object has the following structure.

```typescript
{
  currentKey?: string,
  global: GlobalConfig,
  pageTypeDefault?: DefaultPageConfig
  pageTypes: pageTypeConfig[],
  settings?: object
}
```

---

### OnPageMatchStatusUpdated

The `interactions:onPageMatchStatusUpdated` or `evergage:onPageMatchStatusUpdated` CustomEvent is dispatched whenever the match status of a sitemap's page type is updated. The `matchStatus` array accumulates every time an `OnPageMatchStatusUpdated` CustomEvent is dispatched, in the order the match statuses are updated. If the status is `running`, the `PageMatchStatus` includes the start time. Conversely, if the status is `selected`, `rejected`, or `matched`, the `PageMatchStatus` includes the end time. The `selected` page type is the first page type to be matched. The sitemap does not evaluate other `matched` page types.

The `OnPageMatchStatusUpdated` CustomEvent contains the following `detail`.

```typescript
detail: {
    matchStatus: PageMatchStatus[]
}
```

#### PageMatchStatus

The `PageMatchStatus` object has the following structure.

```typescript
{
  pageName: string;
  status: MatchStatus;
  startTime?: number;
  endTime?: number;
  _reject?: any;
}
```

---

### OnStatSend

The `mcis:onStatSend` or `evergage:onStatSend` CustomEvent is dispatched when a stat is tracked and can be used to [send Personalization campaign stats to third-party tracking tools](https://developer.salesforce.com/docs/marketing/personalization/campaign-development/templates/campaign-stats-tracking.md#sending-campaign-stats-to-third-parties), such as Google Analytics and Adobe Analytics.

**note:** The `OnStatSend` CustomEvent is dispatched with or without the Campaign Stats Gear. For more information on sending campaign stats with or without the Campaign Stats Gear, refer to the [Campaign Stats Tracking](https://developer.salesforce.com/docs/marketing/personalization/campaign-development/templates/campaign-stats-tracking.md) documentation.

The `OnStatSend` CustomEvent contains the following `detail`.

```typescript
detail: {
    campaignStat: CampaignStat,
    campaignResponse: CampaignResponse
}
```

#### CampaignStat

The `CampaignStat` object has the following structure.

```typescript
{
  experienceId: string;
  stat: 'Send' | 'Impression' | 'Click' | 'Dismissal';
  control: boolean;
  catalog?: { [itemTypeKey: string]: string[] };
}
```

#### CampaignResponse

The `CampaignResponse` object has the following structure.

```typescript
{
  campaignId: string;
  campaignJavascriptContent: string;
  campaignName: string;
  campaignType: string;
  experienceId: string;
  experienceName: string;
  experienceSourceCode: string;
  payload: object
  state: string;
  templateNames: string[];
  type: string;
  userGroup: string;
}
```

---

### OnTemplateDisplayEnd

When enabled, the Handlebars Gear dispatches the `mcis:onTemplateDisplayEnd` or `evergage:onTemplateDisplayEnd` CustomEvent on rendering templates. The Campaign Stats Gear listens for this CustomEvent to track campaign stats. Server-side campaigns require the `OnTemplateDisplayEnd` CustomEvent to be manually dispatched. For instructions on how to dispatch an `OnTemplateDisplayEnd` CustomEvent manually without the Handlebars Gear, refer to the [Web Campaign Stats](https://developer.salesforce.com/docs/marketing/personalization/campaign-development/templates/campaign-stats-tracking.md#use-without-handlebars-and-client-side-code) documentation.

The `OnTemplateDisplayEnd` CustomEvent contains the following `detail`.

```typescript
detail: {
  payload: any;
}
```

---

### OnConsentRevoke

The `interactions:onConsentRevoke` or `evergage:onConsentRevoke` CustomEvent is dispatched when a Consents status is changed from `Opt In` to `Opt Out`. This CustomEvent contains information about the Consent that was revoked with the following detail.

```typescript
detail: {
    consent: Consent,
    lastUpdateTime: number,
    lastSentTime?: number
}
```

#### Consent

The `Consent` object included in the `OnConsentRevoke` CustomEvent detail is the consent that was updated and has the following structure.

```typescript
{
  purpose: string,
  provider: string,
  status: "Opt Out"
}
```

---

## SalesforceInteractions CustomEvents

The following CustomEvents are only dispatched on the `SalesforceInteractions` namespace.

### OnBeforeEventSend

The `interactions:onBeforeEventSend` CustomEvent is dispatched by the Salesforce Interactions Web SDK before an event is sent to any modules. This CustomEvent contains the event from the Salesforce Interactions Web SDK and the following detail.

```typescript
{
  actionEvent: ActionEvent<Interaction>;
}
```

#### `ActionEvent<Interaction>`

The `ActionEvent<Interaction>` object has the following structure.

```typescript
{
  interaction: Interaction;
  user?: User;
  account?: Account;
  source?: Source;
  consents?: Consent[];
  explain?: boolean;
  pageView?: boolean;
  time?: number;
  performance?: PerformanceMetrics;
}
```

### OnSetAnonymousId

The `interactions:onSetAnonymousId` CustomEvent is dispatched when an anonymousId is set and contains the following detail.

```typescript
{
  newAnonymousId: string;
}
```

---

### OnResetAnonymousId

The `interactions:onResetAnonymousId` CustomEvent is dispatched when the anonymousId is reset through a call to `SalesforceInteractions.resetAnonymousId`.

---

### OnClearCookie

The `interactions:onClearCookie` CustomEvent is not dispatched by the Salesforce Interactions Web SDK but can be manually dispatched to clear any cookies set by the Web SDK. This CustomEvent can be used to instruct the Salesforce Interactions Web SDK to remove any cookies it has set. The `interactions:onClearCookie` CustomEvent optionally allows for the following detail where `domain` is the `cookieDomain` used for setting cookies in the Web SDK.

```typescript
{
  options: {
    domain: string;
  }
}
```

The following code sample depicts dispatching this CustomEvent with a specified domain.

```javascript
document.dispatchEvent(new CustomEvent(SalesforceInteractions.CustomEvents.OnClearCookie), {
  detail: {
    options: {
      domain: domain,
    },
  },
});
```

## See Also

- [_External Link_: CustomEvent Documentation](https://developer.mozilla.org/en-US/docs/Web/API/CustomEvent)
