---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77d00e832e21843f68aa99d0627836eabe02384839a303bff796011410a62a4d
title: Interface Campaign
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.5.1/api-reference/campaign.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaign.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d922f571c50d5a99bb11bd0f6892be327b544bb11a92efdf738c20ba8b8cfc0d
products:
  - Salesforce Personalization
---
# Interface Campaign

A custom "Data" campaign that the app handles, delivered in response to user interactions with the app and triggered by Marketing Cloud Personalization actions.

```java
public interface Campaign
```

A campaign is delivered to a [`CampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaignhandler.md) registered for a unique app-defined target in the scope of a [`Context`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md) (typically an Activity's Screen via [`Evergage.getScreenForActivity(Activity)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/evergage.md#getscreenforactivity)).

For additional information, see [Mobile Data Campaigns](https://developer.salesforce.com/docs/marketing/personalization/references/mobile-data-campaigns.md). For lifecycle details, see [`Context.setCampaignHandler(com.evergage.android.CampaignHandler, java.lang.String)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#setcampaignhandler).

## Methods

| Methods                                         | Description                                                                                                                                                 | Modifier and Type     |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| [`equals(java.lang.Object)`](#equals)           | Indicates whether this campaign is equivalent to another campaign.                                                                                          | `boolean`             |
| [`getCampaignId()`](#getcampaignid)             | The identifier for this campaign.                                                                                                                           | `java.lang.String`    |
| [`getCampaignName()`](#getcampaignname)         | The name of this campaign, as set in the Personalization UI.                                                                                                | `java.lang.String`    |
| [`getData()`](#getdata)                         | This campaign's dynamic or static JSON payload, as designed in the Personalization UI.                                                                      | `org.json.JSONObject` |
| [`getExperienceId()`](#getexperienceid)         | The identifier of the experience in this campaign.                                                                                                          | `java.lang.String`    |
| [`getExperienceName()`](#getexperiencename)     | The name of the experience in this campaign, as set in the Personalization UI.                                                                              | `java.lang.String`    |
| [`getMessageId()`](#getmessageid)               | The identifier of the message in this campaign.                                                                                                             | `java.lang.String`    |
| [`getPromotedItemKeys()`](#getpromoteditemkeys) | Array of related promoted items, if any, in minimal JSON form.                                                                                              | `org.json.JSONArray`  |
| [`getTarget()`](#gettarget)                     | An app-defined string that uniquely identifies the payload data schema - what the data represents and its purpose.                                          | `java.lang.String`    |
| [`hashCode()`](#hashcode)                       | Returns a hash code for the campaign based on its target, control group, and the IDs and names of the campaign, experience, and message, excluding content. | `int`                 |
| [`isControlGroup()`](#iscontrolgroup)           | If this campaign is for a user in the control group.                                                                                                        | `boolean`             |

### getTarget

```java
@NonNull
String getTarget()
```

An app-defined string that uniquely identifies the payload data schema - what the data represents and its purpose. For example, `Featured Product`, `Recommended Products`, `Info Banner`, and so on.

The target is specified in the Personalization UI when designing the campaign, and in [`Context.setCampaignHandler(com.evergage.android.CampaignHandler, java.lang.String)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#setcampaignhandler) when the app defines a [`CampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaignhandler.md).

To maximize flexibility, all campaigns designed for the same target must share a compatible data structure, in order to be consumable by any [`CampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaignhandler.md) registered by the app for that specific target.

**See Also**

- [`Context.setCampaignHandler(com.evergage.android.CampaignHandler, java.lang.String)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#setcampaignhandler)

### getCampaignId

```java
@NonNull
String getCampaignId()
```

The identifier for this campaign.

### getCampaignName

```java
@NonNull
String getCampaignName()
```

The name of this campaign, as set in the Personalization UI.

### getExperienceId

```java
@NonNull
String getExperienceId()
```

The identifier of the experience in this campaign.

### getExperienceName

```java
@NonNull
String getExperienceName()
```

The name of the experience in this campaign, as set in the Personalization UI.

### getMessageId

```java
@NonNull
String getMessageId()
```

The identifier of the message in this campaign.

### getPromotedItemKeys

```java
@Nullable
org.json.JSONArray getPromotedItemKeys()
```

Array of related promoted items, if any, in minimal JSON form. Automatically used in stat tracking.

### getData

```java
@NonNull
org.json.JSONObject getData()
```

This campaign's dynamic or static JSON payload, as designed in the Personalization UI. The structure must be designed for the app-defined target, in order to be consumable by any [`CampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaignhandler.md) registered for that target.

**See Also**

- [`Context.setCampaignHandler(com.evergage.android.CampaignHandler, java.lang.String)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#setcampaignhandler)

### isControlGroup

```java
boolean isControlGroup()
```

If this campaign is for a user in the control group. If `false`, this campaign must be handled normally. When applicable, show the campaign to the user and track the impression.

If `true`, this campaign must not take effect. Don’t show to the user, but do still track impressions IF the campaign would have been shown.

To ensure accurate statistics, make sure to execute all the logic that could affect whether the campaign is to be shown to the user, regardless of this property. If all those checks pass and `isControlGroup == false`, show the campaign to the user. Finally, call [`Context.trackImpression(com.evergage.android.Campaign)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/context.md#trackimpression) to notify Personalization that the user saw the campaign `(isControlGroup == false)` or would have seen it `(isControlGroup == true)`.

### equals

```java
boolean equals(Object o)
```

Indicates whether this campaign is equivalent to another campaign. Typically used in [`CampaignHandler`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/campaignhandler.md) to avoid reprocessing a campaign that's equivalent to one already visible or active.

The equals method checks for equivalence in the source JSON returned by the server. Campaigns aren’t equal if there are differences in message content.

**Overrides**

[`equals`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/%3Chttps://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals(java.lang.Object)>) in class [`Object`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html).

### hashCode()

```java
int hashCode()
```

This method returns a hash code value for the campaign based off the campaign target, control group, and the IDs and names of the campaign, experience, and message, but not message content.

Campaigns with different message content (due to campaign edits or dynamic message content) currently return the same hashcode. Use [`equals(java.lang.Object)`](#equals) to determine full equivalence or not.

**Overrides**

[`hashCode`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/%3Chttps://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode()>) in class [`Object`](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html).
