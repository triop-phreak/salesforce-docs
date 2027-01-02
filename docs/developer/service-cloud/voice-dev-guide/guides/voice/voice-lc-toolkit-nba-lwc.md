---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4d78391057ee11423f5b02201f231321a944ef0f4f64e9935f7fa20208d0e30
title: Salesforce Voice LWC Toolkit Next Best Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-lc-toolkit-nba-lwc.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lc-toolkit-nba-lwc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f51625d9bacd78898a3142d5f175157725260450bd19c3b5e6c2be73d2ea0cc
products:
  - Service Cloud Voice
---

# Salesforce Voice LWC Toolkit Next Best Action

Give your reps recommendations in real time with Next Best Action.

**note:** This feature isn't supported in Salesforce Voice (Native Telephony).

To incorporate Next Best Action into your Salesforce Voice solution, follow these instructions.

1.  Build a [recommendation strategy](https://help.salesforce.com/articleView?id=nba_recommendations_app.htm&type=5) that uses the filter element and $Request variable. The $Request variable is a map containing key value pairs. For example, if the recommendation strategy receives the data {intent: "refund"} then \$Request.intent evaluates to "refund". To learn more, see [Write an Expression](https://help.salesforce.com/articleView?id=nba_strategy_expressions.htm&type=5).
2.  Enable real time recommendations in your [Actions & Recommendations deployment](https://help.salesforce.com/articleView?id=console_lex_guided_action_list_component.htm&type=5) and select the strategy you just built.
3.  Invoke Einstein Next Best Action with a record ID and key:value pairs in the updateNextBestActions() function parameters. Recommendations are displayed for record pages matching the provided ID. The value given to a particular key can be retrieved in the Recommendation Strategy using \$Request.key in the filter element.

The following filter element expression shows recommendations that contain a particular keyword in the recommendation name. To learn more, see [Write an Expression](https://help.salesforce.com/articleView?id=nba_strategy_expressions.htm&type=5).

```nolang
const toolkitApi = this.template.querySelector('lightning-service-cloud-voice-toolkit-api');
toolkitApi.updateNextBestActions(<recordId>, <payload>);
```

**note:** Next Best Action has [usage-based entitlements](https://help.salesforce.com/articleView?id=nba_perms_and_entitlements.htm). Invoking recommendations in Salesforce Voice counts towards that usage.
