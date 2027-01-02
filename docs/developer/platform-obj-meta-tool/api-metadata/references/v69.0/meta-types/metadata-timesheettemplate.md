---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5508cf4e2039b0d51798995998b05ae9417c9bbbaa87fba112b70b8da8bc4ffa
title: TimeSheetTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-timesheettemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-timesheettemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b24fc03543448978a355a34111ea654f40f05306804c62374090866c52b57e5
products:
  - Salesforce Platform
---
# TimeSheetTemplate

Represents a template for creating time sheets in Field Service.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

TimeSheetTemplate components have the suffix `timeSheetTemplate` and are stored in the `timeSheetTemplates` folder.

## Version

Introduced in API version 46.0.

## Special Access Rules

Field Service must be enabled. Users must have the Customize Application and Time Sheet Template permissions.

## Fields

### active

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the time sheet template is active (`true`) or not (`false`).

### description

- **Type:** string
- **Required:** No
- **Description:** The time sheet template's description.

### frequency

- **Type:** TimeSheetFrequency (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Defines the frequency of the time sheet creation period. One of the following values:
- **Possible values:**
  - **Daily**
  - **Weekly**
  - **EveryTwoWeeks**
  - **TwiceAMonth**
  - **Monthly**

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the time sheet template.

### startDate

- **Type:** date
- **Required:** Yes
- **Description:** Required. The date when the time sheet takes effect.

### timeSheetTemplateAssignments

- **Type:** [TimeSheetTemplateAssignment[]](#timesheettemplateassignment-type)
- **Required:** No
- **Description:** A list of profiles that the template is assigned to.

### workWeekEndDay

- **Type:** DaysOfWeek (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The end day of the template's work week. One of the following values:
- **Possible values:**
  - **Monday**
  - **Tuesday**
  - **Wednesday**
  - **Thursday**
  - **Friday**
  - **Saturday**
  - **Sunday**

### workWeekStartDay

- **Type:** DaysOfWeek (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The start day of the template's work week. One of the following values:
- **Possible values:**
  - **Monday**
  - **Tuesday**
  - **Wednesday**
  - **Thursday**
  - **Friday**
  - **Saturday**
  - **Sunday**

## TimeSheetTemplateAssignment Type

Returns a quick action that’s associated with an EmbeddedServiceLiveAgent setup. The quick action includes the pre-chat form fields that the embedded chat window displays and shows the order in which the fields are displayed.

### Fields

#### assignedTo

- **Type:** string
- **Required:** No
- **Description:** The IDs of the user profiles that a time sheet template is assigned to.

## Declarative Metadata Sample Definition

The following is an example of a TimeSheetTemplate file.

```
<?xml version=“1.0” encoding=“UTF-8"?>
<TimeSheetTemplate xmlns=“http://soap.sforce.com/2006/04/metadata“>
   <active>true</active>
   <description>Time Sheet Template description</description>
   <frequency>Daily</frequency>
   <masterLabel>label</masterLabel>
   <startDate>2018-10-18</startDate>
   <timeSheetTemplateAssignments>
       <assignedTo>admin</assignedTo>
   </timeSheetTemplateAssignments>
   <timeSheetTemplateAssignments>
       <assignedTo>standard</assignedTo>
   </timeSheetTemplateAssignments>
   <workWeekEndDay>Tuesday</workWeekEndDay>
   <workWeekStartDay>Monday</workWeekStartDay>
</TimeSheetTemplate>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version=“1.0” encoding=“UTF-8"?>
<Package xmlns=“http://soap.sforce.com/2006/04/metadata“>
   <types>
       <members>*</members>
       <name>TimeSheetTemplate</name>
   </types>
   <version>46.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

