---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9305ca5fecf0f96448d517a63849352b6753627bd0caccccdedb1f95eb30be0
title: Flicker Defender
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/campaign-development/web-campaigns-templates/flicker-defender.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/flicker-defender.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6f1277faca555a53c88af79eaabb380e25db233ac8398576160df117c25929a
products:
  - Salesforce Personalization
---
# Flicker Defender

The Flicker Defender gear can help prevent flicker caused by the rendering of personalized content (Templates/Campaigns) served by the Marketing Cloud Personalization platform.

Flicker Defender helps prevent flicker by doing the following.

- Initially hides every content zone that has a `selector` by temporarily applying the `visibility: hidden !important` style to elements targeted by that `selector`
- Each hidden content zone is then redisplayed depending on:
  - If it is not targeted by a Template/Campaign for which the user has qualified
  - Upon resolution of the Template/Campaign targeting it
  - When the `redisplayTimeout` is hit
- If a page is not matched or if the Sitemap errors, all hidden content zones are redisplayed following the `pageMatchTimeout`

While there is no limit for either of the timeout values, it is advised to stay under 10000 ms (10 seconds). Additionally, ensure that `pageMatchTimeout` is less than or equal to the `redisplayTimeout`, since `redisplayTimeout` ultimately decides when to reshow all hidden content.

---

## Requirements

For Flicker Defender to work correctly, ensure you meet the following requirements.

- A synchronously integrated Beacon in the `head` of the site is a strict requirement for Flicker Defender to work correctly.
- A working sitemap is necessary for Flicker Defender to work correctly and efficiently. For information on writing a Sitemap, see the [Web Integration](https://developer.salesforce.com/docs/marketing/web-integration.md) documentation.
- At least one Content Zone with a `selector` attribute. _(Note that it is the developer's responsibility to ensure that the CSS selector used is valid.)_

---

## Timeout Configuration

The following Flicker Defense timeout options are configurable from within Site-Wide JavaScript.

```typescript
setPageMatchTimeout(pageMatchTimeout: number = 1000): void
```

`pageMatchTimeout` controls the maximum length of time to wait for a page to be successfully matched before reshowing all hidden content

```javascript
// Example:
SalesforceInteractions.mcis.FlickerDefender.setPageMatchTimeout(2500);
```

```javascript
// Example:
Evergage.FlickerDefender.setPageMatchTimeout(2500);
```

`redisplayTimeout` controls the maximum length of time that content should ever be hidden.

```typescript
setRedisplayTimeout(redisplayTimeout: number = 2500): void
```

```javascript
// Example:
SalesforceInteractions.mcis.FlickerDefender.setRedisplayTimeout(5000);
```

```javascript
// Example:
Evergage.FlickerDefender.setRedisplayTimeout(5000);
```

**note:** Depending on the namespace you're using, calls to `setPageMatchTimeout` and/or `setRedisplayTimeout` must be done before the call to either `SalesforceInteractions.init()` or `Evergage.init()` in Site-Wide JavaScript.

```javascript
// Example:
if (
  typeof (SalesforceInteractions.mcis.FlickerDefender || {}).setPageMatchTimeout === "function"
) {
  SalesforceInteractions.mcis.FlickerDefender.setPageMatchTimeout(2500);
}

if (
  typeof (SalesforceInteractions.mcis.FlickerDefender || {}).setRedisplayTimeout === "function"
) {
  SalesforceInteractions.mcis.FlickerDefender.setRedisplayTimeout(5000);
}

SalesforceInteractions.init().then(() => {
  // sitemap
});
```

```javascript
// Example:
if (typeof (Evergage.FlickerDefender || {}).setPageMatchTimeout === "function") {
  Evergage.FlickerDefender.setPageMatchTimeout(2500);
}

if (typeof (Evergage.FlickerDefender || {}).setRedisplayTimeout === "function") {
  Evergage.FlickerDefender.setRedisplayTimeout(5000);
}

Evergage.init().then(() => {
  // sitemap
});
```

**important:** - By design, Flicker Defender does not run in the Template or Campaign Editors.
- Depending on the SDK namespace you're using, ensure that you call `SalesforceInteractions.init` and `SalesforceInteractions.initSitemap` or `Evergage.init` and `Evergage.initSitemap` as soon as possible in Site-Wide JavaScript, since Flicker Defender relies on those calls to determine when to begin hiding content zones.
- When injecting or forcing the Web SDK URL using the Salesforce Interactions SDK Launcher browser extension, you are simulating an asynchronous implementation of the product. Therefore, at least a small amount of Flicker always appears when injecting or forcing a Web SDK onto the page.

## Disabling Flicker Defender

To effectively disable the Flicker Defender gear, add the following to the top of your sitewide JavaScript.

```javascript
if (
  typeof (SalesforceInteractions.mcis.FlickerDefender || {}).setPageMatchTimeout === "function"
) {
  SalesforceInteractions.mcis.FlickerDefender.setPageMatchTimeout(0);
}

if (
  typeof (SalesforceInteractions.mcis.FlickerDefender || {}).setRedisplayTimeout === "function"
) {
  SalesforceInteractions.mcis.FlickerDefender.setRedisplayTimeout(0);
}
```

```javascript
if (typeof (Evergage.FlickerDefender || {}).setPageMatchTimeout === "function") {
  Evergage.FlickerDefender.setPageMatchTimeout(0);
}

if (typeof (Evergage.FlickerDefender || {}).setRedisplayTimeout === "function") {
  Evergage.FlickerDefender.setRedisplayTimeout(0);
}
```
