---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf3d9ba28b6203f21f16d8321bb5c241d12d20546194d87920cd8265fbc120cf
title: IBusinessObjectivesAndRecsFamily Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-ibusinessobjectivesandrecsfamily-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-ibusinessobjectivesandrecsfamily-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 372b37d65be1623080e6d340a5e1762942c328fc342d0115cdafb6492317994b
products:
  - Salesforce Platform
---

# IBusinessObjectivesAndRecsFamily Class

Get and patch business objectives, or goals. Get, create, patch, and update recommended actions for business objectives.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## IBusinessObjectivesAndRecsFamily Methods

These methods are for `IBusinessObjectivesAndRecsFamily`. All methods are static.

-   **[createRecommendations(busObjRecommendationInput)](#createrecommendationsbusobjrecommendationinput)**  


    Create recommended actions for a business objective, or goal.

-   **[getBusinessObjectives(webstoreId, channelId, kpiName, includeRecSummary, includeInsightSummary)](#getbusinessobjectiveswebstoreid-channelid-kpiname-includerecsummary-includeinsightsummary)**  


    Get business objectives, or goals, for a webstore.

-   **[getRecommendations(businessObjectiveId, domain, channelId, externalName, state, secondaryState, tertiaryState, grouping)](#getrecommendationsbusinessobjectiveid-domain-channelid-externalname-state-secondarystate-tertiarystate-grouping)**  


    Get recommended actions for a business objective, or goal.

-   **[patchBusinessObjective(busObjRecommendationInput)](#patchbusinessobjectivebusobjrecommendationinput)**  


    Partially update a business objective, or goal.

-   **[patchRecommendations(busObjRecommendationInput)](#patchrecommendationsbusobjrecommendationinput)**  


    Partially update a recommended action associated with a business objective, or goal.

-   **[updateRecommendations(busObjRecommendationInput)](#updaterecommendationsbusobjrecommendationinput)**  


    Update a recommended action for a business objective, or goal.


### `createRecommendations(busObjRecommendationInput)`

Create recommended actions for a business objective, or goal.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RecRepresentation createRecommendations(ConnectApi.BusObjRecommendationInputRepresentation busObjRecommendationInput)`



#### Parameters

- _busObjRecommendationInput_

    - : Type: [`ConnectApi.BusObjRecommendationInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-bus-obj-recommendation.md)

      A `ConnectApi.BusObjRecommendationInputRepresentation` object representing a recommended action for a business objective.

#### Return Value

Type: [`ConnectApi.RecRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-rec.md)

### `getBusinessObjectives(webstoreId, channelId, kpiName, includeRecSummary, includeInsightSummary)`

Get business objectives, or goals, for a webstore.

#### API Version

59.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.BusinessObjectivesSummaryOutputRepresentation getBusinessObjectives(String webstoreId, String channelId, String kpiName, Boolean includeRecSummary, Boolean includeInsightSummary)`



#### Parameters

- _webstoreId_

    - : Type: String

      ID of the webstore.

- _channelId_

    - : Type: String

      ID of the channel.

- _kpiName_

    - : Type: String

      Name of the key performance indicator (KPI).

- _includeRecSummary_

    - : Type: Boolean

      Specifies whether to include a summary of recommended actions in the response.

- _includeInsightSummary_

    - : Type: Boolean

      Specifies whether to include insight summary information in the response.

#### Return Value

Type: [`ConnectApi.BusinessObjectivesSummaryOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-business-objectives-summary-output.md)

### `getRecommendations(businessObjectiveId, domain, channelId, externalName, state, secondaryState, tertiaryState, grouping)`

Get recommended actions for a business objective, or goal.

#### API Version

59.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RecommendationsOutputRepresentation getRecommendations(String businessObjectiveId, String domain, String channelId, String externalName, String state, String secondaryState, String tertiaryState, String grouping)`



#### Parameters

- _businessObjectiveId_

    - : Type: String

      ID of the business objective.

- _domain_

    - : Type: String

      Recommendation domain.

- _channelId_

    - : Type: String

      ID of the channel.

- _externalName_

    - : Type: String

      External name of the recommended action.

- _state_

    - : Type: String

      State of the recommended action.

- _secondaryState_

    - : Type: String

      Secondary state of the recommended action.

- _tertiaryState_

    - : Type: String

      Tertiary state of the recommended action.

- _grouping_

    - : Type: String

      Grouping associated with the recommended action. This is a free-form categorization field.

#### Return Value

Type: [`ConnectApi.RecommendationsOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendations-output.md)

### `patchBusinessObjective(busObjRecommendationInput)`

Partially update a business objective, or goal.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.BusObjSummaryOutputRepresentation patchBusinessObjective(ConnectApi.BusinessObjectivesInputRepresentation busObjRecommendationInput)`



#### Parameters

- _busObjRecommendationInput_

    - : Type: [`ConnectApi.BusinessObjectivesInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-business-objective.md)

      A `ConnectApi.BusinessObjectivesInputRepresentation` object representing the business objective or objectives to update.

#### Return Value

Type: [`ConnectApi.BusObjSummaryOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-bus-obj-summary-output.md)

### `patchRecommendations(busObjRecommendationInput)`

Partially update a recommended action associated with a business objective, or goal.

#### API Version

61.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RecRepresentation patchRecommendations(ConnectApi.BusObjRecommendationInputRepresentation busObjRecommendationInput)`



#### Parameters

- _busObjRecommendationInput_

    - : Type: [`ConnectApi.BusObjRecommendationInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-bus-obj-recommendation.md)

      A `ConnectApi.BusObjRecommendationInputRepresentation` object representing the recommended action to update.

#### Return Value

Type: [`ConnectApi.RecRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-rec.md)

### `updateRecommendations(busObjRecommendationInput)`

Update a recommended action for a business objective, or goal.

#### API Version

60.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RecRepresentation updateRecommendations(ConnectApi.BusObjRecommendationInputRepresentation busObjRecommendationInput)`



#### Parameters

- _busObjRecommendationInput_

    - : Type: [`ConnectApi.BusObjRecommendationInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-bus-obj-recommendation.md)

      A `ConnectApi.BusObjRecommendationInputRepresentation` object representing the recommended action to update.

#### Return Value

Type: [`ConnectApi.RecRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-rec.md)

