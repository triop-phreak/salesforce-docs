---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4aea6da76312d7afbf3cc438bb9c8fc64bb88749720b94e6c58d26ece6e403d
title: Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/ai-relationship-research-business-apis-resources.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ai-relationship-research-business-apis-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1a87de3f14df7d8f83d5c48bee18fb4577c1d890c375b7db395bb79d92e5b73
products:
  - Industry Solutions
---

# Resources

Learn more about the available AI Relationship Research API resources.

- **[Confirm CRM Match (POST)](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/connect-resources-confirm-crm-match.md)**

  Confirm or override the CRM record match associated with an object in a Relationship Research insight. Improve object resolution accuracy and make sure objects are linked to the correct CRM records. This resource persists the user's match confirmation, override, or rejection and makes the updated match information available in subsequent insight retrievals and future insight generations.

- **[Dismiss Relationship (POST)](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/connect-resources-dismiss-relationship.md)**

  Dismiss a relationship from a relationship insight. Use this resource to indicate that a relationship is not relevant, incorrect, not actionable, or otherwise must not be shown.

- **[Relationship Insights (GET, POST)](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/connect-resources-relationship-insights.md)**

  Generate or retrieve relationship insights for a Salesforce record. Use POST to start asynchronous relationship insight generation and GET to retrieve the latest available relationship insights for a Salesforce record or a specific relationship insight.

- **[Relationship Insights Job Status (GET)](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resources/connect-resources-relationship-insights-job-status.md)**

  Retrieve the status of a relationship insight generation job. Use this resource to monitor the progress of asynchronous relationship insight generation and retrieve information about the generated relationship insight when available.
