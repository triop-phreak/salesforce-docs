---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b98842615946c7c9d4cee353bf9c7dfda878813bb70a1338ec5c8fde397a6eb9
title: FieldServiceSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-fieldservicesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-fieldservicesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c911819deac9bec0c6ca44593fea864c938aa3a6f1c774eec265a0669ea8e3c
products:
  - Salesforce Platform
---

# FieldServiceSettings

Represents an organization’s Field Service settings.

To learn more about Field Service settings, see [Enable Field Service](https://help.salesforce.com/articleView?id=fs_enable.htm) in Salesforce Help.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for more details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Version

Introduced in API version 40.0.

## File Suffix and Directory Location

FieldServiceSettings components are stored in the **settings** directory. Files use the **.settings** file extension.

## Fields

### advancedDataSyncOrgPreference

- **Type:** boolean
- **Required:** No

### apptAssistantExpiration

- **Type:** int
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** The expiration time of `apptAssistantInfoUrl` after which the customer stops seeing the mobile worker's location and estimated time of arrival.

### apptAssistantInfoUrl

- **Type:** string
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** The tracking URL that helps a customer see the mobile worker's estimated time of arrival and tracking information.

### apptAssistantRadiusUnitValue

- **Type:** ApptAssistantRadiusUnit (enumeration of type string)
- **Required:** No
- **Description:** The units for specifying the geofence radius. When the mobile worker enters this area, a Last Mile notification is automatically sent. Valid values are:

- Kilometer
- Meter
- Mile
- Yard

Available in API version 50.0 and later.

### apptAssistantRadiusValue

- **Type:** int
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** The geofence radius from the service appointment's address used for sending a notification to the customer when the mobile worker approaches the address.

### apptAssistantStatus

- **Type:** string
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** The status on the service appointment used to trigger En Route notification. The value has to match one of the service appointment's Status field options. When the mobile worker selects this status on a service appointment, the customer receives the En Route notification with tracking details.

### canceledDefaultStatus

- **Type:** string
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** The default status value when a service appointment is canceled.

### cannotCompleteDefaultStatus

- **Type:** string
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** The default status value when a service appointment can't be completed.

### canPopulateGoogleAddress

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Allows desktop and mobile to send geolocation and map data to Google and Apple.

### canSendAppCenterCrashReports

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Allows Salesforce to send crash reports to Microsoft App Center.

### canStoreMobileAnalytics

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Allows third parties to store mobile analytics.

### completedDefaultStatus

- **Type:** string
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** The default status value when a service appointment is completed.

### deepLinkPublicSecurityKey

- **Type:** string
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Provides a public security key for users accessing a deep link action in the Field Service mobile app. Hide the redirection warning by configuring the deep link URL with a security key. The deep link URL then processes the security check.

### dispatchedDefaultStatus

- **Type:** string
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** The default status value when a service appointment is dispatched.

### doesAllowEditSaForCrew

- **Type:** boolean
- **Required:** No
- **Description:** Lets service crew members edit their service appointments.

This setting applies only if `doesShareSaWithAr` is selected. For assigned resources of type Crew, crew members get Read-Write access to their service appointment and, if `doesShareSaParentWoWithAr` is selected, to their service appointments’ parent work orders.

### doesAvlCalcInclOvertime

- **Type:** boolean
- **Required:** No

### doesAvlCalcInclPrimOnly

- **Type:** boolean
- **Required:** No

### doesShareSaParentWoWithAr

- **Type:** boolean
- **Required:** No
- **Description:** Shares service appointments’ parent work orders with their assigned resources.

This setting applies only if `doesShareSaWithAr` is selected and sharing access for work orders is set to Private or Public Read Only. Technician assigned resources get Read-Write access to their work orders. For assigned resources of type Crew, the crew leader gets Read-Write access and crew members get Read access. If the service appointment’s parent is a work order line item, assigned resources get access to the associated work order.

### doesShareSaWithAr

- **Type:** boolean
- **Required:** No
- **Description:** Shares dispatched service appointments with their assigned resources.

This setting applies only if sharing access for service appointments is set to Private or Public Read Only. Technician assigned resources get Read-Write access to their service appointments. For assigned resources of type Crew, the crew leader gets Read-Write access and crew members get Read access.

### enableAdvancedDataSync

- **Type:** boolean
- **Required:** No

### enableBatchWindow

- **Type:** boolean
- **Required:** No

### enableDataCaptureControlByParent

- **Type:** boolean
- **Required:** No

### enableDocumentBuilder

- **Type:** boolean
- **Required:** No
- **Description:** Enables access to Document Builder feature.

### enableFieldServiceNotifications

- **Type:** boolean
- **Required:** No

### enableFloatingWorkOrder

- **Type:** boolean
- **Required:** No
- **Description:** Enables floating work orders for the org.

Allows users to create work orders with a floating recurrence cadence based on the previous work order's completion.

### enableGeolocationBasedActionControlByParent

- **Type:** boolean
- **Required:** No

### enableLsdkMode

- **Type:** boolean
- **Required:** No
- **Description:** Enables Lightning SDK in the Field Service mobile app.

### enablePopulateWorkOrderAddress

- **Type:** boolean
- **Required:** No
- **Description:** Allows the address to be populated when work orders are generated from a maintenance plan.

### enableServiceAppointmentLifecycle

- **Type:** boolean
- **Required:** No

### enableStandbyMode

- **Type:** boolean
- **Required:** No
- **Description:** Turns on standby mode in the Field Service mobile app. When enabled, it helps mobile workers conserve battery and reduce distractions by pausing notifications and disabling data syncs when not actively working.

### enableWorkOrders

- **Type:** boolean
- **Required:** No
- **Description:** Enables Work Orders for the org.

This setting allows users to use the Work Order object, whether or not Field Service is enabled. When Field Service is enabled, you can’t turn off Work Orders.

### enableWorkPlansAutoGeneration

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 52.0
- **Description:** Allows work plans and their work steps to be generated automatically when a work order or a work order line item is newly created. The specific work plans and work steps to be generated depends on matching criteria specified in Work Plan Selection Rules.

### enableWorkStepManualStatusUpdate

- **Type:** boolean
- **Required:** No
- **Description:** Allows a work step status to be updated manually. A prompt suggests a status update that users can accept or defer.

### enableWorkStepsHideNotApplicable

- **Type:** boolean
- **Required:** No

### enrouteStatus

- **Type:** string
- **Required:** No

### fieldServiceNotificationsOrgPref

- **Type:** boolean
- **Required:** No
- **Description:** Turns on in-app notifications for the Salesforce mobile app and Lightning Experience users. Notifications are sent when any of the following actions occurs on a work order or work order line item that they own or follow:

- A text or file post is added
- A tracked field is updated
- The record owner changes
- The resource assignments change on a related service appointment

If the option to track all related objects is selected in the feed tracking settings for work orders, users are also notified when child records of work orders—such as service appointments—are created or deleted.

### fieldServiceOrgPref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Field Service is enabled.

### inProgressDefaultStatus

- **Type:** string
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** The default status value when a service appointment is in progress.

### isGeoCodeSyncEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Syncs the location of a Service Resource to an Inventory object.

### isLocationHistoryEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Tracks the location history of a Service Resource.

### mobileFeedbackEmails

- **Type:** string
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Stores an email address to which a feedback email is sent when users leave feedback from the Field Service mobile app.

### noneDefaultStatus

- **Type:** string
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** The default status value when a service appointment has no specific status.

### o2EngineEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** Enables Field Service Enhanced Scheduling and Optimization. The default value is false.

### objectMappingItem

- **Type:** [ObjectMappingItem[]](#objectmappingitem-type)
- **Required:** No
- **Introduced:** API version 52.0
- **Description:** Represents an organization's custom field mapping for Work Plan or Work Step generation. Custom Fields can be mapped from WorkPlanTemplate to WorkPlan, WorkStepTemplate to WorkStep, or WorkPlanTemplateEntry to WorkStep.

### optimizationServiceAccess

- **Type:** boolean
- **Required:** No
- **Description:** Allows the optimization service to access data in your Salesforce org.

### overrideDefaultLwcStyling

- **Type:** boolean
- **Required:** No
- **Description:** Allows the Field Service mobile app to override the default Lightning Web Component (LWC) styling with custom or branded styles. When enabled, it applies custom styling configurations (such as brand colors, themes, and visual elements) to LWCs within the mobile application.

### scheduledDefaultStatus

- **Type:** string
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** The default status value when a service appointment is scheduled.

### serviceAppointmentsDueDateOffsetOrgValue

- **Type:** int
- **Required:** No
- **Description:** Indicates the number of days past the Created Date that the Due Date on auto-created service appointments should fall. Work types include an option to automatically add a service appointment to new work orders or work order line items using the work type.

### useBundler

- **Type:** boolean
- **Required:** No

### useLicenselessPermset

- **Type:** boolean
- **Required:** No

### useWorkCapacity

- **Type:** boolean
- **Required:** No

### workOrderDurationSource

- **Type:** WorkOrderDurationSource (enumeration of type string)
- **Required:** No
- **Description:** The source for the work order duration value. Possible values are:

- WorkType
- TotalFromWorkPlan
- Custom

Available in API version 55.0 and later.

### workOrderLineItemSearchFields

- **Type:** string[]
- **Required:** No
- **Description:** The work order line item fields that the search engine should scan to suggest knowledge articles on work order line items.

### workOrderSearchFields

- **Type:** string[]
- **Required:** No
- **Description:** The work order fields that the search engine should scan to suggest knowledge articles on work orders.

## ObjectMapping Type

Represents a map of fields in the input object to fields in the output object.

### Fields

#### inputObject

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The name of the object type containing the source fields for mapping.
- **Possible values:**
  - **WorkPlanTemplate**
  - **WorkStepTemplate**
  - **WorkPlanTemplateEntry**

#### mappingFields

- **Type:** [ObjectMappingField[]](#objectmappingfield-type)
- **Required:** No
- **Description:** Required. The mapping of source object fields to target object fields.

#### outputObject

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The name of the object type that receives data from the source fields.
- **Possible values:**
  - **WorkPlan**
  - **WorkStep**

## ObjectMappingField Type

A field name in the input object and the corresponding field name in the output object.

### Fields

#### inputField

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of a custom field supplying source data. This field is from the object specified in `inputObject`.

#### outputField

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of a custom field that receives data from the source field specified in `inputField`. This field is from the object specified in `outputObject`.

## ObjectMappingItem Type

Represents an organization's custom field mapping for Work Plan or Work Step generation. Custom Fields can be mapped from WorkPlanTemplate to WorkPlan, WorkStepTemplate to WorkStep, or WorkPlanTemplateEntry to WorkStep.

### Version

Introduced in API version 52.0.

### Fields

#### mappingType

- **Type:** MappingType (enumeration of type string)
- **Required:** Yes
- **Description:** The type of object mapping.
- **Possible values:**
  - **WorkPlans_WorkPlanTemplate_WorkPlan** — Maps a WorkPlanTemplate to a WorkPlan
  - **WorkPlans_WorkStepTemplate_WorkStep** — Maps a WorkStepTemplate to a WorkStep
  - **WorkPlans_WorkPlanTemplateEntry_WorkStep** — Maps a WorkPlanTemplateEntry to a WorkStep

#### objectMapping

- **Type:** [ObjectMapping](#objectmapping-type)
- **Required:** Yes
- **Description:** The object mapping details.

## Declarative Metadata Sample Definition

This sample file shows a subset of the possible field service settings that you can customize.

```
<?xml version="1.0" encoding="UTF-8"?>
<FieldServiceSettings xmlns="http://soap.sforce.com/2006/04/metadata">
   <doesAllowEditSaForCrew>false</doesAllowEditSaForCrew>
   <doesShareSaParentWoWithAr>false</doesShareSaParentWoWithAr>
   <doesShareSaWithAr>false</doesShareSaWithAr>
   <enableWorkOrders>false</enableWorkOrders>
   <enableWorkPlansAutoGeneration>true</enableWorkPlansAutoGeneration>
   <fieldServiceNotificationsOrgPref>false</fieldServiceNotificationsOrgPref>
   <fieldServiceOrgPref>true</fieldServiceOrgPref>
   <isGeoCodeSyncEnabled>false</isGeoCodeSyncEnabled>
   <isLocationHistoryEnabled>false</isLocationHistoryEnabled>
   <o2EngineEnabled>false</o2EngineEnabled>
   <objectMappingItem>
      <mappingType>WorkPlans_WorkPlanTemplate_WorkPlan</mappingType>
      <objectMapping>
         <inputObject>WorkPlanTemplate</inputObject>
         <mappingFields>
            <inputField>WorkPlanTemplate_CustomNumberField__c</inputField>
            <outputField>WorkPlan_CustomNumberField__c</outputField>
         </mappingFields>
         <mappingFields>
            <inputField>WorkPlanTemplate_CustomTextField__c</inputField>
            <outputField>WorkPlan_CustomPicklistField__c</outputField>
         </mappingFields>
         <outputObject>WorkPlan</outputObject>
      </objectMapping>
   </objectMappingItem>
   <objectMappingItem>
      <mappingType>WorkPlans_WorkStepTemplate_WorkStep</mappingType>
      <objectMapping>
         <inputObject>WorkStepTemplate</inputObject>
         <mappingFields>
            <inputField>WokStepTemplate_CustomNumberField__c</inputField>
            <outputField>WokStep_CustomNumberField__c</outputField>
         </mappingFields>
         <mappingFields>
            <inputField>WokStepTemplate_CustomTextField__c</inputField>
            <outputField>WokStep_CustomTextField__c</outputField>
         </mappingFields>
         <outputObject>WorkStep</outputObject>
      </objectMapping>
   </objectMappingItem>
   <objectMappingItem>
      <mappingType>WorkPlans_WorkPlanTemplateEntry_WorkStep</mappingType>
      <objectMapping>
         <inputObject>WorkPlanTemplateEntry</inputObject>
         <mappingFields>
            <inputField>WorkPlanTemplateEntry_CustomDateField__c</inputField>
            <outputField>WokStep_CustomDateField__c</outputField>
         </mappingFields>
         <outputObject>WorkStep</outputObject>
      </objectMapping>
   </objectMappingItem>
   <optimizationServiceAccess>false</optimizationServiceAccess>
   <serviceAppointmentsDueDateOffsetOrgValue>7</serviceAppointmentsDueDateOffsetOrgValue>
   <workOrderLineItemSearchFields>Subject</workOrderLineItemSearchFields>
   <workOrderSearchFields>Subject</workOrderSearchFields>
</FieldServiceSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

