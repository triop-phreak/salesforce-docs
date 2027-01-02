---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e538440420e65b42f088f9f4aabfc15578760ea2145993e79ba84194d9ad6da9
title: View the Insights Dashboard for Agentforce Coworker
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker/agentforce-coworker-monitor/agentforce-coworker-insights/agentforce-coworker-insights-view.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-insights-view.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 749c9615ad13cca080a38134cafe6cdef3753536ea4628c348b61ab8bb540912
products:
  - Agentforce
---
# View the Insights Dashboard for Agentforce Coworker

Open the out-of-the-box dashboards for Agentforce Coworker adoption, usage, and feedback. Agentforce Coworker must already be enabled. Agentforce Coworker Insights also requires that Einstein Audit and Feedback Data is enabled. See [Enable Einstein Audit and Feedback Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5). Agentforce Coworker Insights is enabled by default when Agentforce Coworker is enabled. There's no separate activation step unless Insights failed to install. If Insights isn't enabled, an admin can turn it on from the Insights page. An admin can also turn Insights off.

| REQUIRED EDITIONS AND PERMISSIONS | |
| :-------------------------------- | :-------------------------------------------------------------------------------- |
| Available in: | Enterprise, Unlimited, and Agentforce 1 Editions |
| To view the dashboards: | System Admin profile and Agentforce Coworker Admin permission set |

1. From **Setup**, in the Quick Find box, enter `Agentforce Coworker`.
2. In the left navigation, select **Insights**.
3. If Insights isn't on, click **Turn on Insights**.
   - If the page loads, you see dashboards and usage charts.
   - If the page load fails, wait a few minutes. Then click **Try Again**, or turn Insights on.
4. Set your filters. They apply to every chart and metric.
   - Set **Group dates by** to day, week, or month, and then click **Apply**. Each point on the chart is one day, one week, or one month, depending on what you choose.
   - Set **Date range** to how far back to look, such as the last several weeks.
   - Choose the **Surfaces** you want to include. Surfaces are where you access Agentforce Coworker, including Salesforce CRM or standalone apps.

**note:** To turn off Insights, turn the toggle on the Insights page to **Off**.
