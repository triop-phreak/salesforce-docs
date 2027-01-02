---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e32c2de1b9a2df5a3e9c6e881994a53385fca4113203630a7b326a6c549bde73
title: Data 360 Connect REST API Release Notes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/connectapi/guides/release-notes.md
canonical_url: https://developer.salesforce.com/docs/data/connectapi/guide/release-notes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1647fb13d4d601d1473ea1f7a7267daef8993981ea8bea25a330d266d27d4ee1
products:
  - Data 360
---
# Data 360 Connect REST API Release Notes

Learn about changes to Data 360 Connect REST API.

## Winter '27 (v68.0)

### New and Changed Endpoints

#### Agent Configuration
- Make a GET request to the new `/ssot/agentic/agent/{agentIdOrApiName}/context-pack-definition-associations` endpoint to get agent context pack definition associations.
- Make a PUT request to the new `/ssot/agentic/agent/{agentIdOrApiName}/context-pack-definition-associations` endpoint to replace agent context pack definition associations.
- Make a GET request to the new `/ssot/agentic/context-pack-definitions` endpoint to get context pack definitions.
- Make a POST request to the new `/ssot/agentic/context-pack-definitions` endpoint to create a draft context pack.
- Make a DELETE request to the new `/ssot/agentic/context-pack-definitions/{contextPackIdOrName}` endpoint to delete a context pack definition.
- Make a GET request to the new `/ssot/agentic/context-pack-definitions/{contextPackIdOrName}` endpoint to get a context pack definition.
- Make a PUT request to the new `/ssot/agentic/context-pack-definitions/{contextPackIdOrName}` endpoint to update a context pack definition.
- Make a POST request to the new `/ssot/agentic/context-pack-definitions/{contextPackIdOrName}/actions/activate` endpoint to activate a context pack.
- Make a POST request to the new `/ssot/agentic/context-pack-definitions/{contextPackIdOrName}/actions/validate` endpoint to validate a context pack.

#### Catalog Metadata

- Make a POST request to the new `/ssot/catalog-metadata/bulk-fetch` endpoint to bulk fetch catalog metadata.
- Make a GET request to the new `/ssot/catalog-metadata/by-key/{metadataType}/{name}` endpoint to look up catalog metadata by composite key.
- Make a GET request to the new `/ssot/catalog-metadata/by-key/{metadataType}/{name}/relationships` endpoint to get catalog metadata relationships by composite key.
- Make a POST request to the new `/ssot/catalog-metadata/children/bulk-fetch` endpoint to bulk fetch catalog metadata children.
- Make a GET request to the new `/ssot/catalog-metadata/lastExtractionInfo` endpoint to get the last catalog extraction information.
- Make a GET request to the new `/ssot/catalog-metadata/refreshStatus` endpoint to get the catalog refresh status.
- Make a GET request to the new `/ssot/catalog-metadata/relationships/{edgeIdentifier}/children` endpoint to get the field-level details for a catalog metadata relationship.
- Make a POST request to the new `/ssot/catalog-metadata/search` endpoint to search catalog metadata.
- Make a POST request to the new `/ssot/catalog-metadata/triggerFullExtraction` endpoint to trigger a full catalog extraction.
- Make a GET request to the new `/ssot/catalog-metadata/types` endpoint to get catalog metadata types.
- Make a GET request to the new `/ssot/catalog-metadata/types/{typeName}` endpoint to describe a catalog metadata type.
- Make a GET request to the new `/ssot/catalog-metadata/{identifier}` endpoint to get catalog metadata by identifier.
- Make a GET request to the new `/ssot/catalog-metadata/{identifier}/children` endpoint to get child catalog metadata records.
- Make a GET request to the new `/ssot/catalog-metadata/{identifier}/relationships` endpoint to get catalog metadata relationships.

## Summer '26 (v67.0)

### New and Changed Endpoints

#### Activations

- Make a GET request to the new `/ssot/activation-external-platforms/{idOrName}` endpoint to get an activation external platform.
- Make a GET request to the new `/ssot/activation-platforms` endpoint to get activation platforms.
- Make a POST request to the new `/ssot/activation-platforms` endpoint to create an activation platform.
- Make a DELETE request to the new `/ssot/activation-platforms/{idOrName}` endpoint to delete an activation platform.
- Make a GET request to the new `/ssot/activation-platforms/{idOrName}` endpoint to get an activation platform.
- Make a PATCH request to the new `/ssot/activation-platforms/{idOrName}` endpoint to update an activation platform.
- Make a POST request to the new `/ssot/activation-platforms/{idOrName}/actions/disable` endpoint to disable an activation platform.
- Make a POST request to the new `/ssot/activation-platforms/{idOrName}/actions/enable` endpoint to enable an activation platform.
- Make a POST request to the new `/ssot/activation-platforms/{idOrName}/actions/publish` endpoint to publish an activation platform.
- Make a POST request to the new `/ssot/activation-platforms/{idOrName}/actions/retry-sync` endpoint to retry activation platform synchronization.
- Make a POST request to the new `/ssot/activation-platforms/{idOrName}/actions/set-privacy-type` endpoint to set an activation platform privacy type.
- Make a GET request to the new `/ssot/activation-platforms/{idOrName}/metadata/action-sources` endpoint to get action sources for an event.
- Make a GET request to the new `/ssot/activation-platforms/{idOrName}/metadata/events` endpoint to get events for an activation platform.
- Make a GET request to the new `/ssot/activation-platforms/{idOrName}/metadata/partner-object-types` endpoint to get partner-object types for an activation platform.
- Make a POST request to the new `/ssot/activation-targets/actions/{activationTargetId}/assign-ad-account` endpoint to assign an ad account.
- Make a POST request to the new `/ssot/activation-targets/actions/{activationTargetId}/disable` endpoint to disable an activation target.
- Make a POST request to the new `/ssot/activation-targets/actions/{activationTargetId}/enable` endpoint to enable an activation target.
- Make a POST request to the new `/ssot/activation-targets/actions/{activationTargetId}/retry-sync` endpoint to retry activation target synchronization.
- Make a GET request to the new `/ssot/activation-targets/metadata/activation-platforms` endpoint to get activation platform metadata.
- Make a GET request to the new `/ssot/activation-targets/metadata/communication-capping-data-spaces` endpoint to get communication capping data spaces.
- Make a GET request to the new `/ssot/activation-targets/metadata/dataspace-account-validation` endpoint to validate a data space account for a target.
- Make a GET request to the new `/ssot/activation-targets/metadata/mc-enterprises` endpoint to get Marketing Cloud enterprises.
- Make a GET request to the new `/ssot/activation-targets/metadata/target-platform-fields` endpoint to get activation target platform fields.
- Make a GET request to the new `/ssot/activation-targets/{activationTargetId}/available-ad-accounts` endpoint to get available ad accounts.
- Make a GET request to the new `/ssot/activation-targets/{activationTargetId}/partner-objects` endpoint to get partner objects.
- Make a POST request to the new `/ssot/activations/actions/{activationId}/disable` endpoint to disable an activation.
- Make a POST request to the new `/ssot/activations/actions/{activationId}/enable` endpoint to enable an activation.
- Make a POST request to the new `/ssot/activations/actions/{activationId}/full-refresh` endpoint to trigger an activation full refresh.
- Make a POST request to the new `/ssot/activations/actions/{activationId}/retry-sync` endpoint to retry activation synchronization.
- Make a GET request to the new `/ssot/activations/metadata/activatable-data-object-categories` endpoint to get data object categories available for activation.
- Make a GET request to the new `/ssot/activations/metadata/channel-preferences` endpoint to get channel preferences.
- Make a GET request to the new `/ssot/activations/metadata/channels` endpoint to get channels.
- Make a GET request to the new `/ssot/activations/metadata/consent-data-model-objects` endpoint to get consent data model objects.
- Make a GET request to the new `/ssot/activations/metadata/data-sources` endpoint to get data sources.
- Make a GET request to the new `/ssot/activations/metadata/limits/related-attribute-activation-quota` endpoint to get the related-attribute activation quota.
- Make a GET request to the new `/ssot/activations/metadata/limits/related-attribute-configuration-limits` endpoint to get related-attribute configuration limits.
- Make a GET request to the new `/ssot/activations/metadata/match-boost-identity-providers` endpoint to get identity providers for match boost.
- Make a GET request to the new `/ssot/activations/metadata/streaming-eligibility` endpoint to get streaming eligibility.
- Make a GET request to the new `/ssot/activations/{activationId}/history` endpoint to get activation history.

#### Data Governance

- Make a GET request to the new `/ssot/data-governance/auto-tagging-jobs` endpoint to get auto-tagging jobs.
- Make a GET request to the new `/ssot/data-governance/auto-tagging-jobs/{id}` endpoint to get an auto-tagging job.
- Make a GET request to the new `/ssot/data-governance/classification-assignments` endpoint to get classification assignments.
- Make a POST request to the new `/ssot/data-governance/classification-assignments` endpoint to create a classification assignment.
- Make a POST request to the new `/ssot/data-governance/classification-assignments/actions/bulk-create` endpoint to bulk create classification assignments.
- Make a POST request to the new `/ssot/data-governance/classification-assignments/actions/bulk-delete` endpoint to bulk delete classification assignments.
- Make a DELETE request to the new `/ssot/data-governance/classification-assignments/{id}` endpoint to delete a classification assignment.
- Make a GET request to the new `/ssot/data-governance/classification-assignments/{id}` endpoint to get a classification assignment.
- Make a GET request to the new `/ssot/data-governance/classification-taxonomies` endpoint to get classification taxonomies.
- Make a POST request to the new `/ssot/data-governance/classification-taxonomies` endpoint to create a classification taxonomy.
- Make a POST request to the new `/ssot/data-governance/classification-taxonomies/actions/bulk-create` endpoint to bulk create classification taxonomies.
- Make a POST request to the new `/ssot/data-governance/classification-taxonomies/actions/bulk-delete` endpoint to bulk delete classification taxonomies.
- Make a POST request to the new `/ssot/data-governance/classification-taxonomies/actions/bulk-update` endpoint to bulk update classification taxonomies.
- Make a DELETE request to the new `/ssot/data-governance/classification-taxonomies/{name}` endpoint to delete a classification taxonomy.
- Make a GET request to the new `/ssot/data-governance/classification-taxonomies/{name}` endpoint to get a classification taxonomy.
- Make a PATCH request to the new `/ssot/data-governance/classification-taxonomies/{name}` endpoint to update a classification taxonomy.
- Make a GET request to the new `/ssot/data-governance/classifications` endpoint to get classifications.
- Make a POST request to the new `/ssot/data-governance/classifications` endpoint to create a classification.
- Make a POST request to the new `/ssot/data-governance/classifications/actions/bulk-create` endpoint to bulk create classifications.
- Make a POST request to the new `/ssot/data-governance/classifications/actions/bulk-delete` endpoint to bulk delete classifications.
- Make a POST request to the new `/ssot/data-governance/classifications/actions/bulk-update` endpoint to bulk update classifications.
- Make a DELETE request to the new `/ssot/data-governance/classifications/{fullyQualifiedName}` endpoint to delete a classification.
- Make a GET request to the new `/ssot/data-governance/classifications/{fullyQualifiedName}` endpoint to get a classification.
- Make a PATCH request to the new `/ssot/data-governance/classifications/{fullyQualifiedName}` endpoint to update a classification.
- Make a GET request to the new `/ssot/data-governance/classifications/{fullyQualifiedName}/assignments` endpoint to get classification assignments on a classification.
- Make a GET request to the new `/ssot/data-governance/tag-assignments` endpoint to get tag assignments.
- Make a POST request to the new `/ssot/data-governance/tag-assignments` endpoint to create a tag assignment.
- Make a POST request to the new `/ssot/data-governance/tag-assignments/actions/bulk-create` endpoint to bulk create tag assignments.
- Make a POST request to the new `/ssot/data-governance/tag-assignments/actions/bulk-delete` endpoint to bulk delete tag assignments.
- Make a DELETE request to the new `/ssot/data-governance/tag-assignments/{id}` endpoint to delete a tag assignment.
- Make a GET request to the new `/ssot/data-governance/tag-assignments/{id}` endpoint to get a tag assignment.
- Make a GET request to the new `/ssot/data-governance/tag-suggestions` endpoint to get tag suggestions.
- Make a POST request to the new `/ssot/data-governance/tag-suggestions/actions/approve` endpoint to approve tag suggestions.
- Make a POST request to the new `/ssot/data-governance/tag-suggestions/actions/generate` endpoint to generate tag suggestions.
- Make a POST request to the new `/ssot/data-governance/tag-suggestions/actions/reject` endpoint to reject tag suggestions.
- Make a GET request to the new `/ssot/data-governance/tag-suggestions/{id}` endpoint to get a tag suggestion.
- Make a GET request to the new `/ssot/data-governance/tag-taxonomies` endpoint to get tag taxonomies.
- Make a POST request to the new `/ssot/data-governance/tag-taxonomies` endpoint to create a tag taxonomy.
- Make a POST request to the new `/ssot/data-governance/tag-taxonomies/actions/bulk-create` endpoint to bulk create tag taxonomies.
- Make a POST request to the new `/ssot/data-governance/tag-taxonomies/actions/bulk-delete` endpoint to bulk delete tag taxonomies.
- Make a POST request to the new `/ssot/data-governance/tag-taxonomies/actions/bulk-update` endpoint to bulk update tag taxonomies.
- Make a DELETE request to the new `/ssot/data-governance/tag-taxonomies/{fullyQualifiedName}` endpoint to delete a tag taxonomy.
- Make a GET request to the new `/ssot/data-governance/tag-taxonomies/{fullyQualifiedName}` endpoint to get a tag taxonomy.
- Make a PATCH request to the new `/ssot/data-governance/tag-taxonomies/{fullyQualifiedName}` endpoint to update a tag taxonomy.
- Make a POST request to the new `/ssot/data-governance/tag-taxonomies/{fullyQualifiedName}/detection-instructions/actions/bulk-create` endpoint to bulk create tag detection instructions.
- Make a GET request to the new `/ssot/data-governance/tag-taxonomies/{fullyQualifiedName}/tags-with-active-detection-instructions` endpoint to get tags with active detection instructions.
- Make a GET request to the new `/ssot/data-governance/tags` endpoint to get tags.
- Make a POST request to the new `/ssot/data-governance/tags` endpoint to create a tag.
- Make a POST request to the new `/ssot/data-governance/tags/actions/bulk-create` endpoint to bulk create tags.
- Make a POST request to the new `/ssot/data-governance/tags/actions/bulk-delete` endpoint to bulk delete tags.
- Make a POST request to the new `/ssot/data-governance/tags/actions/bulk-update` endpoint to bulk update tags.
- Make a POST request to the new `/ssot/data-governance/tags/actions/propagate` endpoint to propagate tags.
- Make a DELETE request to the new `/ssot/data-governance/tags/{fullyQualifiedName}` endpoint to delete a tag.
- Make a GET request to the new `/ssot/data-governance/tags/{fullyQualifiedName}` endpoint to get a tag.
- Make a PATCH request to the new `/ssot/data-governance/tags/{fullyQualifiedName}` endpoint to update a tag.
- Make a GET request to the new `/ssot/data-governance/tags/{fullyQualifiedName}/assignments` endpoint to get tag assignments on a tag.
- Make a POST request to the new `/ssot/data-governance/tags/{fullyQualifiedName}/detection-instructions` endpoint to create a tag detection instruction.
- Make a DELETE request to the new `/ssot/data-governance/tags/{fullyQualifiedName}/detection-instructions/active` endpoint to delete a tag detection instruction.
- Make a GET request to the new `/ssot/data-governance/tags/{fullyQualifiedName}/detection-instructions/active` endpoint to get a tag detection instruction.

#### Data Graphs

- Make a POST request to the new `/ssot/data-graphs/{dataGraphName}/actions/activate` endpoint to activate a data graph.

#### Data Spaces

- Make a GET request to the changed `/ssot/data-spaces/{idOrName}/members` endpoint to get data space members. Use the new `continuationToken` parameter to retrieve the next page of results.

#### Document AI

- Make a POST request to the new `/ssot/document-processing/actions/detect-schema` endpoint to detect a Document AI schema.

#### Notebook AI

- Make a GET request to the new `/ssot/knowledge-space/deep-research/{researchId}` endpoint to get deep research status.
- Make a PATCH request to the new `/ssot/knowledge-space/deep-research/{researchId}` endpoint to update a deep research plan.
- Make a POST request to the new `/ssot/knowledge-space/deep-research/{researchId}/cancel` endpoint to cancel a running deep research job.
- Make a POST request to the new `/ssot/knowledge-space/deep-research/{researchId}/report` endpoint to get a deep research report.
- Make a POST request to the new `/ssot/knowledge-space/deep-research/{researchId}/run` endpoint to run deep research.
- Make a POST request to the new `/ssot/knowledge-space/space/{knowledgeSpaceApiNameOrId}/deep-research/source` endpoint to add deep research as a knowledge source.

#### Machine Learning

- Make a POST request to the new `/ssot/machine-learning/retrievers/actions/review` endpoint to review a retriever.

### Changed Request Schemas

#### Activation Definition Input (Used by `POST /ssot/activations` and `PUT /ssot/activations/{activationId}`)

- `developerName` (new) - Must be unique. The request fails if an activation with the same developer name already exists.
- `processingType` (new) - Processing type for DMO activations. Required when `activationType` is `DMO`.
- `waterfallSelectedChildSegmentsConfig` (new) - Details about the selected Waterfall child segments. Required when `segmentApiName` references a Waterfall segment type; must not be present otherwise.

### Changed Response Schemas

#### Activation Output (Used by `POST /ssot/activations`, `GET /ssot/activations/{activationId}`, and more)

- `processingType` (new) - Processing type for DMO activations.
- `waterfallSelectedChildSegmentsConfig` (new) - Details about the selected Waterfall child segments. Required when `segmentApiName` references a Waterfall segment type; must not be present otherwise.

#### Data Space Member Collection Output (Used by `GET /ssot/data-spaces/{idOrName}/members`)

- `continuationToken` (new) - Token used to retrieve the next page of data space members. Returned in the response whenever more results remain.

#### Data Transform Action Response Output (Used by `POST /ssot/data-transforms/{dataTransformNameOrId}/actions/cancel`, `POST /ssot/data-transforms/{dataTransformNameOrId}/actions/rebuild`, and more)

- `requestId` (new) - Request ID assigned to the data transform run request for tracking.

#### Data Transform Run History Collection Output (Used by `GET /ssot/data-transforms/{dataTransformNameOrId}/run-history`)

- `histories` (changed) - Each array item now returns run-history details that match the data transform type, such as Batch or Streaming.
