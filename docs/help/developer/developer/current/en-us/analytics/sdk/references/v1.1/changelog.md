---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 929123dcd71710235b9d4c1bdb4c96b1e00d9fd47695cfe1a92abc497b3eaacb
title: Untitled
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/changelog.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/changelog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 877e20c826e73f0abeeb05b89c5653930fd83e37d9fec7d419b5a3914be6fb10
products:
  - Tableau Next
---
## CHANGELOG
1.1.0 (2026-04-11)

### 🚀 Features

- **AnalyticsAgent**: New embeddable component for conversational analytics powered by Agentforce
  - **Single-context mode**: Provide `contextConfig` to bind the agent to a specific dashboard, metric, or semantic model
  - **Multi-component mode**: Omit `contextConfig` to automatically track all embedded `AnalyticsDashboard` and `AnalyticsMetric` components on the page
  - Customizable UI via `AgentStyleTokens` for theming the agent to match your application
  - Configurable header, agent name, and welcome text via `AgentProps`
  - `startNewAgentSession()` method to programmatically restart the agent conversation
  - HTML custom element support via `<analytics-agent>` tag
  - Full multi-org support — specify `orgUrl` to connect the agent to a specific org
- New exports: `AnalyticsAgent`, `AgentContextType` enum, `AgentProps` type, `AgentStyleTokens` type
- MFA and password-reset flow: `AUTH_REDIRECT` handling with `retryOrAddOrgs` and org URL credential support after completing the challenge
- **AnalyticsDashboard — `customViewId`**: Optional property (and HTML attribute `custom-view-id`) to load a saved custom view so the embedded dashboard applies the same saved filter state as in Tableau Next—useful when embedding from a URL that includes `customViewId`, or to preserve interactivity context (for example in Slack integrations)
- **AnalyticsDashboard — dashboard actions**: Dashboard button actions are supported in third-party embedding, including Salesforce Flows, page navigation, and URL navigation

### 🩹 Fixes

- Logout performance improved