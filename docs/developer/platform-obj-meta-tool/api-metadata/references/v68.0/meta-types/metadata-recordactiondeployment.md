---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88fe17c60c712abc3df9ccbd8997d1e7893151ab49227eada7297e4853f56e32
title: RecordActionDeployment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-recordactiondeployment.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-recordactiondeployment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 362bc6d6f1f89ef1a08bbb34afada084003dd1b1e3e281caac23f73eae62ae3c
products:
  - Salesforce Platform
---
# RecordActionDeployment

Represents configuration settings for the Actions & Recommendations, Action Launcher, and Bulk Action Panel components. For example, you can have a deployment that specifies which types of actions to display, default actions for channels, and the actions that users can add at runtime. If the component shows Next Best Action recommendations, the deployment configures which strategies to use and how recommendations appear.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

RecordActionDeployment values are stored in the `developer_name.deployment` file in the `recordActionDeployments` directory.

**note:** We don’t recommend programmatically changing the API name of a RecordActionDeployment.

## Version

Introduced in API version 45.0.

## Fields

### channelConfigurations

- **Type:** [RecordActionDeploymentChannel[]](#recordactiondeploymentchannel-type)
- **Required:** No
- **Description:** Specifies configuration settings for different channels in an Actions & Recommendations deployment.

### componentName

- **Type:** ComponentName (enumeration of type string)
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Specifies the name of the component used in the deployment: For example, a value of 1 indicates that 1 is stored in the database if Action Launcher is used to create a deployment.
- **Possible values:**
  - **ActionsAndRecommendations** — 0
  - **ActionLauncher** — 1
  - **BulkActionPanel** — 2. This value is available in API version 60.0 and later

### deploymentContexts

- **Type:** [RecordActionDeploymentContext[]](#recordactiondeploymentcontext-type)
- **Required:** No
- **Introduced:** API version 46.0
- **Description:** Specifies the object context for quick actions and Next Best Action strategies.

### hasComponents

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Indicates whether the record actions deployment includes components (`true`) or not (`false`).

### hasGuidedActions

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 46.0
- **Description:** Specifies that the component shows standard actions; for example, flows and quick actions.

### hasOmniscripts

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Indicates whether the record actions deployment includes OmniScripts (`true`) or not (`false`). The default value is `false`.

### hasRecommendations

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 46.0
- **Description:** Specifies that the component shows recommendations from a Next Best Action strategy.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the name of the deployment.

### recommendation

- **Type:** [RecordActionRecommendation](#recordactionrecommendation-type)
- **Required:** No
- **Introduced:** API version 46.0
- **Description:** Specifies settings for how Next Best Action recommendations appear in the component.

### selectableItems

- **Type:** [RecordActionSelectableItem[]](#recordactionselectableitem-type)
- **Required:** No
- **Description:** Specifies the actions that users can add at runtime.

### shouldLaunchActionOnReject

- **Type:** boolean
- **Required:** Yes
- **Introduced:** API version 48.0
- **Description:** Required. If `true`, launch the flow when the recommendation is rejected by the agent.

## RecordActionDefaultItem Type

Represents actions and attributes specified as channel defaults in a deployment.

### Fields

#### action

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the API name of an action. For example, the API name of a flow, such as `Verify_Information`.

#### isMandatory

- **Type:** boolean
- **Required:** No
- **Description:** Specifies whether the action is marked as mandatory. The default value is `false`.

#### isUiRemoveHidden

- **Type:** boolean
- **Required:** No
- **Description:** Specifies whether the remove option is hidden in the UI. The default value is false. If `true`, the UI hides the ability to remove the action from the list.

#### pinned

- **Type:** PinnedAction (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Indicates whether the action is pinned to the `Top` or `Bottom`, or unpinned (`None`). The default value is `None`.

#### position

- **Type:** int
- **Required:** Yes
- **Description:** Required. Indicates the order of the action among all actions associated with this record.

#### type

- **Type:** RecordActionType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of action that’s associated with the record.
- **Possible values:**
  - **Flow**
  - **QuickAction** — (Available in API version 46.0 and later.)
  - **OmniScript** — (Available in API version 56.0 and later.)
  - **LWC** — (Available in API version 62.0 and later.)
  - **SvcCatalogItemDef** — (Available in API version 62.0 and later.)
  - **WebLink** — (Available in API version 62.0 and later.)

## RecordActionDeploymentChannel Type

Specifies channel-specific defaults to show in the Actions & Recommendations component. The component displays the channel defaults when the list is otherwise empty.

### Fields

#### channel

- **Type:** ChannelSource (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Specifies the channel. Valid values are `Phone`, `Chat`, or `Default`.

#### channelItems

- **Type:** [RecordActionDefaultItem[]](#recordactiondefaultitem-type)
- **Required:** No
- **Description:** Specifies default actions for a channel and attributes for each action, such as whether the action is pinned to the list top or bottom or whether an action is considered mandatory.

#### isAutopopEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Specifies whether the first action in the list is launched when the record page opens. If `true`, the first action is launched. The default value is `false`.

## RecordActionDeploymentContext Type

Specifies an object that provides context for quick actions and Next Best Action strategies. When the component appears on this type of page, it includes object-specific quick actions and uses an object-specific strategy to filter recommendations. **note:** We support a maximum of 10 objects that provide context within a deployment.

### Version

Introduced in API version 46.0.

**note:** We support a maximum of 10 objects that provide context within a deployment.

### Fields

#### entityName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the API name of an object to use as context.

#### recommendationStrategy

- **Type:** string
- **Required:** No
- **Description:** Specifies the API name of a Next Best Action strategy that overrides the default strategy on this page. A strategy is a metadata type [RecommendationStrategy](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-recommendationstrategy.md).

## RecordActionRecommendation Type

Specifies settings to display Next Best Action recommendations in the component.

### Version

Introduced in API version 46.0.

### Fields

#### defaultStrategy

- **Type:** string
- **Required:** No
- **Description:** Specifies the API name of the default Next Best Action strategy, which is a metadata type, [RecommendationStrategy](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-recommendationstrategy.md).

#### hasDescription

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. If `true`, display the description for the recommendation.

#### hasImage

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. If `true`, display the image for the recommendation.

#### hasRejectAction

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. If `true`, display the label that the user clicks to reject the recommendation.

#### hasTitle

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. If `true`, display the title for the recommendation.

#### maxDisplayRecommendations

- **Type:** int
- **Required:** Yes
- **Description:** Required. Specifies the maximum number of recommendations to display. Valid values are 1–4.

#### shouldLaunchActionOnReject

- **Type:** boolean
- **Required:** Yes

## RecordActionSelectableItem Type

Represents the set of actions available for users to add to the component at runtime.

### Fields

#### action

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the API name of an action. For example, the API name of a flow, such as `Verify_Information`.

#### frequentActionSequenceNbr

- **Type:** int
- **Required:** No
- **Description:** The sequence number that's assigned to a frequently used action that's shown on Action Launcher. Available in version 57.0 and later.

This field applies only to Action Launcher.

#### isFrequentAction

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether an action is frequently accessed by users (`true`) or not (`false`). Available in version 57.0 and later.

This field applies only to Action Launcher.

#### type

- **Type:** RecordActionType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of action that’s associated with the record.
- **Possible values:**
  - **Flow**
  - **QuickAction** — (Available in API version 46.0 and later.)
  - **OmniScript** — (Available in API version 56.0 and later.)
  - **LWC** — (Available in API version 62.0 and later.)
  - **SvcCatalogItemDef** — (Available in API version 62.0 and later.)
  - **WebLink** — (Available in API version 62.0 and later.)

## Declarative Metadata Sample Definition

The following is a sample of a `recordActionDeployment` file.

```
<RecordActionDeployment xmlns="http://soap.sforce.com/2006/04/metadata">
    <channelConfigurations>
        <channel>Phone</channel>
        <channelItems>
            <action>Sample_Flow</action>
            <isMandatory>false</isMandatory>
            <isUiRemoveHidden>false</isUiRemoveHidden>
            <position>1</position>
            <pinned>Top</pinned>
            <type>Flow</type>
        </channelItems>
        <channelItems>
            <action>Another_Sample_Flow</action>
            <isMandatory>false</isMandatory>
            <isUiRemoveHidden>true</isUiRemoveHidden>
            <position>2</position>
            <pinned>Top</pinned>
            <type>Flow</type>
        </channelItems>
        <isAutopopEnabled>true</isAutopopEnabled>
    </channelConfigurations>
    <masterLabel>Sample Deployment</masterLabel>
    <selectableItems>
        <action>Sample_Flow</action>
        <type>Flow</type>
        <isFrequentAction>true</isFrequentAction>
        <frequentActionSequenceNbr>1</frequentActionSequenceNbr>
    </selectableItems>
    <selectableItems>
        <action>Sample_Flow_2</action>
        <type>Flow</type>
        <isFrequentAction>false</isFrequentAction>
    </selectableItems>
    <hasGuidedActions>true</hasGuidedActions>
    <hasRecommendations>true</hasRecommendations>
    <recommendation>
        <defaultStrategy>Sample_Global_Strategy</defaultStrategy>
        <maxDisplayRecommendations>4</maxDisplayRecommendations>
        <hasImage>true</hasImage>
        <hasDescription>true</hasDescription>
        <hasRejectAction>true</hasRejectAction>
        <hasTitle>true</hasTitle>
    </recommendation>
    <deploymentContexts>
        <entityName>Case</entityName>
        <recommendationStrategy>Sample_Case_Strategy</recommendationStrategy>
    </deploymentContexts>
    <deploymentContexts>
        <entityName>Account</entityName>
        <recommendationStrategy>Sample_Acc_Strategy</recommendationStrategy>
    </deploymentContexts>
</RecordActionDeployment>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>SecondTest</fullName>
    <types>
        <members>Sample_Flow</members>
        <members>Another_Sample_Flow</members>
        <members>Sample_Flow_2</members>
        <name>Flow</name>
    </types>
    <types>
        <members>SampleDeployment</members>
        <name>RecordActionDeployment</name>
    </types>
    <version>45.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

