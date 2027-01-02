---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91a47d42df373f31e14dada014b237386343aedce510d2cbd7f1e3767cd2649e
title: Salesforce Voice Aura Toolkit Next Best Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-lc-toolkit-using-nba.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lc-toolkit-using-nba.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d497cf60ffc0a9e3b402b4508a33176639a1d3d0224d20f3057ee062bf3a92d
products:
  - Service Cloud Voice
---

# Salesforce Voice Aura Toolkit Next Best Action

Give your reps recommendations in real time with Next Best Action.

To incorporate Next Best Action into your Salesforce Voice solution, follow these instructions.

**note:** Next Best Action isn’t supported in Salesforce Voice (Native Telephony).

Next Best Action has [usage-based entitlements](https://help.salesforce.com/articleView?id=nba_perms_and_entitlements.htm). Invoking recommendations in Salesforce Voice counts towards that usage.

1.  Build a [recommendation strategy](https://help.salesforce.com/articleView?id=nba_recommendations_app.htm&type=5) that uses the filter element and $Request variable. The $Request variable is a map containing key value pairs. For example, if the recommendation strategy receives the data {intent: "refund"} then \$Request.intent evaluates to "refund". To learn more, see [Write an Expression](https://help.salesforce.com/articleView?id=nba_strategy_expressions.htm&type=5).
2.  Enable real time recommendations in your [Actions & Recommendations deployment](https://help.salesforce.com/articleView?id=console_lex_guided_action_list_component.htm&type=5) and select the strategy you just built.
3.  Invoke Einstein Next Best Action with a record ID and key:value pairs in the updateNextBestActions() function parameters. Recommendations are displayed for record pages matching the provided ID. The value given to a particular key can be retrieved in the Recommendation Strategy using \$Request.key in the filter element.

The following filter element expression shows recommendations that contain a particular keyword in the recommendation name. To learn more, see [Write an Expression](https://help.salesforce.com/articleView?id=nba_strategy_expressions.htm&type=5).

```nolang
$Request.key != '' && CONTAINS(Name, $Request.key)
```

The following code invokes the next best action function.

```javascript
cmp.find("voiceToolkitApi").updateNextBestActions(recordId, params);
```

Sample function call:

```javascript
cmp.find("voiceToolkitApi").updateNextBestActions("0LQxx0000004GcSGAU", { intent: "refund" });
```

**See Also**

- [_Salesforce Help:_ Einstein Next Best Action](https://help.salesforce.com/articleView?id=einstein_next_best_action.htm)
- [_Salesforce Help:_ Einstein Next Best Action Entitlements](https://help.salesforce.com/articleView?id=nba_perms_and_entitlements.htm)
