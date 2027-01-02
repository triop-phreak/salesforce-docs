---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64a66b160653e1c942b4789812971c75115c1d60d634a402082d02b652a48faa
title: Response Bodies
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/ai-relationship-research-business-apis-responses.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ai-relationship-research-business-apis-responses.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ec3112a7340377e123afd0d74f8a1dacc315bd44754b9409228d8d2973ef082
products:
  - Industry Solutions
---

# Response Bodies

Learn more about the available response bodies of AI Relationship Research APIs.

- **[Confirm CRM Match](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-confirm-crm-match.md)**

  Output representation of the updated CRM match and resolution information for the specified object after the match confirmation, override, or rejection is processed. The response includes the object's current resolution status, CRM match details, and links for retrieving the updated relationship insight.

- **[CRM Match Detail](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-crm-match-detail.md)**

  Output representation that contains information about the CRM record matched to the object, including the matched record ID, record type, and match source.

- **[CRM Match Object](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-crm-match-entity.md)**

  Output representation for the CRM match operation. Contains the object's updated resolution status, CRM match information, and related links for retrieving the updated relationship insight.

- **[CRM Match Links](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-crm-match-links.md)**

  Output representation that contain links related to the CRM match update, including a self link and a link to the associated relationship insight.

- **[Dismiss Relationship](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-dismiss-relationship.md)**

  Output representation that contains information about the dismissed relationship and links to retrieve the associated relationship insight.

- **[Generate Relationship Insights](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-generate-relationship-insights.md)**

  Output representation that contains the relationship insight generation details and links to related resources.

- **[Get Relationship Insights](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-get-relationship-insights.md)**

  Output representation of the full viewable insight graph.

- **[Get Relationship Insights Job Status](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-get-relationship-insights-job-status.md)**

  Output representation that contains information about the relationship insight generation job and links to related resources.

- **[RRA Entity](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-rra-entity.md)**

  Output representation that contains information about an object in the relationship insight graph.

- **[RRA Insight Graph](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-rra-insight-graph.md)**

  Output representation of graph payload, such as nodes and edges for UI rendering.

- **[RRA Insight Header](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-rra-insight-header.md)**

  Header metadata for an insight (maps to RRAInsight).

- **[RRA Insight Source](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-rra-insight-source.md)**

  Output representation of source details that's used to derive a relationship. Source provenance maps to RRAInsightSource.

- **[RRA Insight Target](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-rra-insight-target.md)**

  Output representation details of the target record metadata for the insight.

- **[RRA Job Error](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-rra-job-error.md)**

  Output representation of error details gated by includeDiagnostics and caller permissions.

- **[RRA Job Links](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-rra-job-links.md)**

  Hypermedia links for job status and insight retrieval.

- **[RRA Job Progress](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-rra-job-progress.md)**

  Output representation that contains progress information for the relationship insight generation job.

- **[RRA Job Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-rra-job-result.md)**

  Result pointer when job completes.

- **[RRA Links](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-rra-links.md)**

  Hypermedia links for related actions or resources.

- **[RRA Rel Evidence](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-rra-rel-evidence.md)**

  Output representation of evidence that supports a relationship. Evidence maps to RRARelEvidence.

- **[RRA Relationship](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-rra-relationship.md)**

  Output representation that contains information about a relationship between objects in the relationship insight graph. Relationship edge maps to RRARelationship, optionally projected to FlexibleHierarchyNodeRela.
