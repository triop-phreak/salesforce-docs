---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b539083411ca4fc70b620bc187ec3966bc3db7557232dbfc53697f941d90650c
title: EnablementProgramDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-enablementprogramdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-enablementprogramdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ab7c707c323aca96a4252f70d8b1e80d205417f873ff13d35d8c70fcfc889e9
products:
  - Salesforce Platform
---

# EnablementProgramDefinition

Represents an Enablement program, which includes exercises and measurable milestones to help users such as sales reps achieve specific outcomes related to your company’s revenue goals.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

EnablementProgramDefinition components have the suffix `.enablementProgramDefinition` and are stored in the `enablementProgramDefinitions` folder.

## Version

Introduced in API version 61.0.

## Special Access Rules

To access Enablement programs, the Design and Deliver Enablement Programs permission is required. This permission is available with the Enablement add-on license.

For partner programs in supported Experience Cloud sites, a [supported Partner Relationship Management (PRM) add-on license](https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&type=5) is also required.

## Fields

### description

- **Type:** string
- **Required:** Yes
- **Description:** Required. A summary of the program’s goals and content that’s visible to users.

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The unique programmatic name for the program record.

### doesAllowSelfEnrollment

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users can self-enroll in programs that are shared with them (`true`) or take only assigned programs (`false`). The default value is `false`.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. A user-friendly name for the program, which is defined when the program is created.

### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the program that’s visible to users.

### network

- **Type:** string
- **Required:** No
- **Description:** The Experience Cloud site where a program is published for partner users.

### sections

- **Type:** [EnablementProgramSection[]](#enablementprogramsection-type)
- **Required:** No
- **Description:** Groups of milestones and exercises within a program.

### tasks

- **Type:** [EnablementProgramTask[]](#enablementprogramtask-type)
- **Required:** No
- **Description:** The outcome, milestones, and exercises in the program.

### type

- **Type:** string
- **Required:** Yes
- **Description:** Required. Indicates whether the program is for sales users in Lightning Experience (`Enablement`) or partner users in supported Experience Cloud sites (`PtnrEnablement`).

## EnablementProgramSection Type

Represents a logical, trackable group of milestones and exercises within an Enablement program. When users take programs, they can expand or collapse sections.

### Fields

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The unique programmatic name for the section.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The title of the section that’s visible to users when they take the program.

#### sequenceNumber

- **Type:** int
- **Required:** Yes
- **Description:** Required. A number that specifies the order of the section, relative to other sections, starting at 0.

#### tasks

- **Type:** [EnablementProgramTask[]](#enablementprogramtask-type)
- **Required:** No
- **Description:** The milestones and exercises in the section.

## EnablementProgramTask Type

Represents an outcome, milestone, or exercise in an Enablement program. A program task is also known as a program item.

### Fields

#### customSubCategoryName

- **Type:** string
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** The API name of custom exercise task subcategory. This value determines the type of the custom exercise and its associated content.

#### day

- **Type:** int
- **Required:** Yes
- **Description:** Required. The day of the program when the item is due, relative to the program's start date. For example, if a user is expected to complete an exercise where they watch a product demo by day 2, this field’s value is 2. For an outcome, this field specifies the number of days the full program takes. For example, if your program lasts 60 days, the value of this field is 60 for the outcome. This field’s value contributes to the program’s due date that users see when they take the program.

#### description

- **Type:** string
- **Required:** Yes
- **Description:** Required. A summary of the outcome, milestone, or exercise that’s visible to users when they take the program.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The unique programmatic name for the outcome, milestone, or exercise.

#### exercise

- **Type:** [EnablementProgramTaskExercise](#enablementprogramtaskexercise-type)
- **Required:** No
- **Description:** The content used with an exercise.

If `taskSubCategory` is `ActionItem`, this field isn’t included when retrieving metadata.

#### milestone

- **Type:** [EnablementProgramTaskMilestone](#enablementprogramtaskmilestone-type)
- **Required:** No
- **Description:** The definition of an outcome or milestone, including the Enablement measures used and the criteria for completing the goal.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The title of the outcome, milestone, or exercise that’s visible to users when they take the program.

#### sequenceNumber

- **Type:** int
- **Required:** Yes
- **Description:** Required. A number that specifies the order of the milestone or exercise, relative to other milestones or exercises that have the same due date in the program or in the same section, starting at 0. This number determines the order of items that users see for that day in the program.

#### taskCategory

- **Type:** ProgramTaskDefCategory (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of the program item.

Values are:

`Milestone` is used for both the program’s outcome and incremental milestones.
- **Possible values:**
  - **Exercise**
  - **Milestone**

#### taskSubCategory

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of exercise. This value determines the content associated with the exercise. For example, if the field value is `Video`, the exercise must reference video content from the Enablement workspace in the Digital Experiences app.

When `taskCategory` is `Milestone`, the value of `taskSubCategory` must be `Other`.
- **Possible values:**
  - **ActionItem**
  - **AudioRecording**
  - **CustomExercise** — Available in API version 62.0 and later.
  - **Document**
  - **FeedbackRequest**
  - **Other**
  - **OtherExercise**
  - **ScheduledEvent**
  - **TextLesson**
  - **Trailhead**
  - **Video**

## EnablementProgramTaskCmsContent Type

Defines content managed in the Enablement workspace in the Digital Experiences app for the Audio Recording, Document, Other, Scheduled Event, Text Lesson, or Video exercise types.

### Fields

#### apiName

- **Type:** string
- **Required:** Yes
- **Description:** Required in API version 62.0. The unique programmatic ID of the Digital Experiences content for the exercise. This string’s format is `workspaceType/workspaceApiName.contentFQN/contentApiName`, which matches the `fullName` field value on the corresponding DigitalExperience metadata type.

For example, a Link content record from the Enablement workspace has this API name: `enablement/sfdcEnablement_EnablementWorkspace.sfdc_enablement__link/link_API_name`.

#### contentKey

- **Type:** string
- **Required:** No
- **Description:** Required in API version 61.0 only.

## EnablementProgramTaskCustomContent Type

Defines content used with a custom exercise type.

### Fields

#### content

- **Type:** string
- **Required:** No
- **Description:** A serialized string returned by the Apex class that’s specified in the corresponding [LearningItemType](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-learningitemtype.md) metadata type’s `apexSerializerDeserializer` field. This string identifies the content used with the custom exercise type so the custom exercise can be recreated in the destination org. This string:

- Can’t exceed 250 characters
- Must contain only alphanumeric characters

For details, see [Implement Custom Exercise Types for Enablement Programs](https://developer.salesforce.com/docs/sales/enablement/guide/enablement-custom-exercises-intro.html) in the *Sales Programs and Partner Tracks with Enablement Developer Guide*.

## EnablementProgramTaskExercise Type

Represents the content used with an exercise in an Enablement program.

### Fields

#### cmsContent

- **Type:** [EnablementProgramTaskCmsContent](#enablementprogramtaskcmscontent-type)
- **Required:** No
- **Description:** The definition of content managed in the Enablement workspace in the Digital Experiences app when `taskSubCategory` on EnablementProgramTask is `AudioRecording`, `Document`, `OtherExercise`, `ScheduledEvent`, `TextLesson`, or `Video`.

#### customContent

- **Type:** [EnablementProgramTaskCustomContent](#enablementprogramtaskcustomcontent-type)
- **Required:** No
- **Description:** The definition of content used with a custom exercise type when `taskSubCategory` on EnablementProgramTask is `CustomExercise`.

#### externalContent

- **Type:** [EnablementProgramTaskExternalContent](#enablementprogramtaskexternalcontent-type)
- **Required:** No
- **Description:** The definition of Trailhead content when `taskSubCategory` on EnablementProgramTask is `Trailhead`.

#### feedbackContent

- **Type:** [EnablementProgramTaskFeedbackContent](#enablementprogramtaskfeedbackcontent-type)
- **Required:** No
- **Description:** The definition of an assessment survey or Einstein prompt template when `taskSubCategory` on EnablementProgramTask is `FeedbackRequest`.

## EnablementProgramTaskExternalContent Type

Defines Trailhead content for the Trailhead exercise type.

### Fields

#### externalId

- **Type:** string
- **Required:** Yes
- **Description:** Required. The API name of the Trailhead module used with the exercise.

#### providerType

- **Type:** ProgramExtContentDefProvider (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The supported external content platform or system.

Values are:
- **Possible values:**
  - **Trailhead**

## EnablementProgramTaskFeedbackContent Type

Defines the assessment survey or Einstein prompt template for the Feedback Request exercise type.

### Fields

#### inviteeCount

- **Type:** int
- **Required:** No
- **Description:** The number of peers or managers that the user is required to invite for giving feedback when `type` is `PeerFeedback`. Each peer or manager receives an invitation to the assessment survey associated with the Feedback Request exercise.

When `type` is `AIFeedback`, this value is always `1`.

#### promptTemplate

- **Type:** string
- **Required:** No
- **Description:** The prompt template to use with this exercise when `type` is `AIFeedback`.

#### surveyDeveloperName

- **Type:** string
- **Required:** No
- **Description:** The unique programmatic name for the assessment survey that’s sent to peers and managers when `type` is `PeerFeedback`.

#### type

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of feedback used with the exercise.

Values are:
- **Possible values:**
  - **AIFeedback** — Users submit a video call, and Einstein generates feedback from the call’s transcription. With this type, `promptTemplate` is required.
  - **PeerFeedback** — Users submit a URL to a sample of their work, and select peers and managers to review their work. Selected peers and managers complete an assessment survey. With this type, `surveyId` is required.

## EnablementProgramTaskMilestone Type

Defines the requirements for an outcome or milestone, including the Enablement measures used for tracking activity and the criteria for completing the outcome or milestone.

### Fields

#### compositeMilestoneType

- **Type:** EnblCompositeMilestoneType (enumeration of type string)
- **Required:** No
- **Description:** The type of logic to use for evaluating the activity from two Enablement measures in a composite milestone.

Values are:
- **Possible values:**
  - **Addition**
  - **Division**
  - **Percentage**

#### isMilestoneAnOutcome

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the program item is the program’s outcome (`true`) or an incremental milestone (`false`).

#### milestoneMeasures

- **Type:** [EnablementProgramTaskMilestoneMeasure[]](#enablementprogramtaskmilestonemeasure-type)
- **Required:** No
- **Description:** The Enablement measures used with the outcome or milestone.

#### milestoneTarget

- **Type:** double
- **Required:** No
- **Description:** The target value for a user to achieve to get credit for completing the outcome or milestone. The unit depends on the specific measure used with the outcome or milestone. For example, if the measure is the dollar amount of all closed opportunities, then the field value is measured in dollars.

#### minimumSampleSize

- **Type:** int
- **Required:** No
- **Description:** The number of records to evaluate when calculating progress for an outcome or milestone that uses an average-based measure. Use this field with `milestoneTarget`. For example, if you want users to achieve an average deal size of $50,000 after closing 4 deals, then this field’s value is `4` and `milestoneTarget` is `50000`.

#### startDay

- **Type:** int
- **Required:** No

## EnablementProgramTaskMilestoneMeasure Type

Defines the Enablement measure used with an outcome or milestone.

### Fields

#### measureDefinitionDeveloperName

- **Type:** string
- **Required:** Yes
- **Description:** The unique programmatic name of the Enablement measure used with the outcome or milestone.

#### sequenceNumber

- **Type:** int
- **Required:** No
- **Description:** A number that specifies the order of the Enablement measure when multiple measures are used with one outcome or milestone, starting at 0. For example, in a composite milestone that uses the Percentage function, the measure that provides the numerator value is sequence 0 and the measure that provides the denominator value is sequence 1.

## Declarative Metadata Sample Definition

The following is an example of an EnablementProgramDefinition component.

```
<?xml version="1.0" encoding="UTF-8"?>
<EnablementProgramDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>Get started with sales at Cloud Kicks and close your first deal!</description>
    <developerName>Get_Started_Close_First_Deal_Program</developerName>
    <doesAllowSelfEnrollment>false</doesAllowSelfEnrollment>
    <masterLabel>Welcome to Sales at Cloud Kicks</masterLabel>
    <name>Welcome to Sales at Cloud Kicks</name>
    <sections>
        <developerName>section_0</developerName>
        <name>Learn the Ropes in Your First Week</name>
        <sequenceNumber>0</sequenceNumber>
        <tasks>
            <day>1</day>
            <description>Learn the basics of sales at Cloud Kicks.</description>
            <developerName>task_0</developerName>
            <exercise>
                <externalContent>
                    <externalId>sales-rep-training</externalId>
                    <providerType>Trailhead</providerType>
                </externalContent>
            </exercise>
            <name>Sales Rep Training</name>
            <sequenceNumber>0</sequenceNumber>
            <taskCategory>Exercise</taskCategory>
            <taskSubCategory>Trailhead</taskSubCategory>
        </tasks>
        <tasks>
            <day>2</day>
            <description>Watch our CEO explain the company vision.</description>
            <developerName>task_1</developerName>
            <exercise>
                <cmsContent>
                    <apiName>enablement/sfdcEnablement_EnablementWorkspace.sfdc_enablement__link/company_vision_video</apiName>
                </cmsContent>
            </exercise>
            <name>See Our Company Vision</name>
            <sequenceNumber>1</sequenceNumber>
            <taskCategory>Exercise</taskCategory>
            <taskSubCategory>Video</taskSubCategory>
        </tasks>
        <tasks>
            <day>3</day>
            <description>Action Item</description>
            <developerName>task_2</developerName>
            <name>Action Item</name>
            <sequenceNumber>2</sequenceNumber>
            <taskCategory>Exercise</taskCategory>
            <taskSubCategory>ActionItem</taskSubCategory>
        </tasks>
        <tasks>
            <day>4</day>
            <description>Try out your first sales patch at Cloud Kicks and get feedback from our in-house experts.</description>
            <developerName>task_3</developerName>
            <exercise>
                <feedbackContent>
                <inviteeCount>1</inviteeCount>
                <surveyDeveloperName>discovery_call_assessment</surveyDeveloperName>
            </feedbackContent>
            </exercise>
            <name>Feedback from Peers and Managers</name>
            <sequenceNumber>3</sequenceNumber>
            <taskCategory>Exercise</taskCategory>
            <taskSubCategory>FeedbackRequest</taskSubCategory>
        </tasks>
        <tasks>
            <day>5</day>
            <description>Complete a discovery calls by day 5.</description>
            <developerName>task_4</developerName>
            <isMilestoneAnOutcome>false</isMilestoneAnOutcome>
            <milestone>
                <milestoneMeasures>
                    <measureDefinitionDeveloperName>salesforceTemplate_CallsEmails</measureDefinitionDeveloperName>
                </milestoneMeasures>
                <milestoneTarget>1.0</milestoneTarget>
            </milestone>
            <name>Log a Discovery Call by Day 5</name>
            <sequenceNumber>4</sequenceNumber>
            <taskCategory>Milestone</taskCategory>
            <taskSubCategory>Other</taskSubCategory>
        </tasks>
        <tasks>
            <day>6</day>
            <description>Browse our sales leaders blog for more insights.</description>
            <developerName>task_5</developerName>
            <exercise>
                <cmsContent>
                    <apiName>enablement/sfdcEnablement_EnablementWorkspace.sfdc_enablement__link/sales_blog</apiName>
                </cmsContent>
            </exercise>
            <name>Review Tips from Sales Leaders</name>
            <sequenceNumber>5</sequenceNumber>
            <taskCategory>Exercise</taskCategory>
            <taskSubCategory>OtherExercise</taskSubCategory>
        </tasks>
        <tasks>
            <day>7</day>
            <description>Follow a screen flow for onboarding to the sales team.</description>
            <developerName>task_6</developerName>
            <exercise>
                <customContent>
                    <content>flowDeveloperName=OnboardingFlow</content>
                </customContent>
            </exercise>
            <name>Onboarding Flow</name>
            <sequenceNumber>6</sequenceNumber>
            <taskCategory>Exercise</taskCategory>
            <taskSubCategory>CustomExercise</taskSubCategory>
            <customSubCategoryName>ScreenFlowTaskSubCategory</customSubCategoryName>
        </tasks>
    </sections>
    <tasks>
        <day>30</day>
        <description>Close your first opportunity. To make sure it's counted, set the opportunity Stage field to Closed Won.</description>
        <developerName>task_enablementProgramOutcomeCard</developerName>
        <isMilestoneAnOutcome>true</isMilestoneAnOutcome>
        <milestone>
            <milestoneMeasures>
                <measureDefinitionDeveloperName>measure_CloseFirstDeal</measureDefinitionDeveloperName>
            </milestoneMeasures>
            <milestoneTarget>1.0</milestoneTarget>
        </milestone>
        <name>outcome</name>
        <sequenceNumber>0</sequenceNumber>
        <taskCategory>Milestone</taskCategory>
        <taskSubCategory>Other</taskSubCategory>
    </tasks>        
    <type>Enablement</type>
</EnablementProgramDefinition>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Get_Started_Close_First_Deal_Program</members>
        <name>EnablementProgramDefinition</name>
    </types>
    <version>61.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

