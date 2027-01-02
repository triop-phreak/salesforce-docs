---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ede61cb1ee174eee0bbc27bf0d6bca6c19aedc22383367b3099eec58c9ac344
title: Debugging Constraint Modeling Language (CML)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-debugging-cml.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-debugging-cml.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a76f026f6eb1bccd6efa5c7487f956b2628c52e1879f7e8f5b213a5b69581bb
products:
  - Revenue Cloud
---

# Debugging Constraint Modeling Language (CML)

For optimal performance with CML, follow the performance guidelines and use debug logging to debug constraint models.

Follow these performance guidelines to prevent performance issues.

|Metric|Optimal|marginal|critical|
|------|-------|--------|--------|
|Total Execution Time|\<100 ms|100 ms–1 s|>1 s (10 s = hard timeout)|
|Backtracks|\<1,000|1,000–10,000|>10,000|
|Constraint Violations|0|1–100|>100|

-   Asset count impact: Configurations with 2,500 or more assets can experience noticeable evaluation delays. Keep asset counts below this threshold, or expect longer execution times as the count grows.
-   OR-chain overload: Long chains of OR conditions force the engine to explore many alternative paths, which drives up backtracks and execution time. Refactor these rules using boolean intermediary variables that consolidate the conditions, so the engine evaluates a single flag instead of rechecking every branch.
-   Domain range reduction: Narrow the range of values a variable can take to give the engine fewer possibilities to test, cut backtracks, and speed up constraint solving. Apply tighter bounds, remove unreachable values, and split broad domains into smaller sets so the solver converges faster.

To debug constraint models and troubleshoot performance issues, turn on debug logging in Apex and set the debug log level to FINE. For more information on debug logging in Salesforce, see these topics in Salesforce Help:

-   [Set Up Debug Logging](https://help.salesforce.com/s/articleView?id=xcloud.code_add_users_debug_log.htm)
-   [Debug Log](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_debugging_debug_log.htm)
-   [Debug Log Levels](https://help.salesforce.com/s/articleView?id=platform.code_setting_debug_log_levels.htm)

Use the Apex log to get information about constraint rules engine performance when running a constraint model, including performance degradation or unexpected behavior. To improve performance, modify the constraint model based on information in the log.

For tips on writing trouble-free CML, see [Constraint Modeling Language (CML) Best Practices](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-cml-best-practices.md).

-   **[About the Apex Debugging Log File](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-about-the-apex-debugging-log-file.md)**  


    The Apex debugging log file contains three sections: RLM_CONFIGURATOR_BEGIN, RLM_CONFIGURATOR_STATS, and RLM_CONFIGURATOR_END.

-   **[Use the Apex Debugging Log File](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-use-the-apex-debugging-log-file.md)**  


    To find possible reasons for the performance problems and identify solutions, look at the RLM_CONFIGURATOR_STATS section of the log file.


