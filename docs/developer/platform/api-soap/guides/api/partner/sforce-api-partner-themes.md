---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf6c1961149adc39b117a4a64ddbddbf2f1b501c9330cc204a7975063fe9e595
title: User Interface Themes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/partner/sforce-api-partner-themes.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-partner-themes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ed1055e0f875b62388350426f767fdda62b7cbe6ba1dedf5f22b8487db35eab
products:
  - Salesforce Platform
---

# User Interface Themes

Back in the Winter ’06 release, Salesforce started supporting multiple user interface themes, allowing you to use different sets of icons and colors for the user interface. But these user interface themes do not apply when your org is using Lightning Experience.

| Required Editions                            |
| -------------------------------------------- |
| Available in: Salesforce Classic and earlier |

Two user interface themes match the earlier iterations of Salesforce.

- Theme3—The “Salesforce Classic 2010 user interface theme.” This interface was previously referred to as “Salesforce” or “new user interface theme.” You might also be familiar with it as the Salesforce Aloha interface.
- Theme2—The “Salesforce Classic 2005 user interface theme.” This interface was previously referred to as “Salesforce Classic” or the “classic user interface theme.”

The [`getUserInfo()`](https://developer.salesforce.com/docs/platform/api/utils/sforce-api-calls-getuserinfo.md) call returns a [`getUserInfoResult`](https://developer.salesforce.com/docs/platform/api/utils/sforce-api-calls-getuserinfo-getuserinforesult.md) object, which includes the [`userUiSkin`](https://developer.salesforce.com/docs/platform/api/utils/sforce-api-calls-getuserinfo-getuserinforesult.md) property. This property informs you of the user’s current user interface theme.

Use the [`describeQuickActions()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describequickactions.md), [`describeTabs()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describetabs.md), and [`describeTheme()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describetheme.md) calls and their return types to get information on theme icons and colors.

Style sheets are available to mimic the look and feel of the older user interfaces. For more information, see Styling Visualforce Pages in the _Visualforce Developer's Guide_. But if you’re planning to switch to Lightning Experience, consider the Lightning Component framework, our new UI framework. See the “[Lightning Components](https://trailhead.salesforce.com/module/lex_dev_lc_basics)” module in the [Develop for Lightning Experience](https://trailhead.salesforce.com/trail/lex_dev) Trailhead trail to learn more.
