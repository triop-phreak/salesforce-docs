---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff2d2bc61a9c293b3822282021121efc340960f8374beb86c4905bf509384977
title: AppointmentAssignmentPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-appointmentassignmentpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-appointmentassignmentpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 863f10e2dedcebf2f1e60f77128464c20eed63d5b6d4e7ab2a28a36ef5f24136
products:
  - Salesforce Platform
---

# AppointmentAssignmentPolicy

Represents the information about a resource assignment rule.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AppointmentAssignmentPolicy components have the suffix `.policy` and are stored in the `appointmentAssignmentPolicies` folder.

## Version

Introduced in API version 53.0.

## Fields

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for the appointment assignment policy.

### policyApplicableDuration

- **Type:** PolicyApplicableDuration (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The frequency at which the utilization of service resources is calculated.
- **Possible values:**
  - **Monthly**
  - **ParameterBased**
  - **Weekly**

### policyType

- **Type:** AssignmentPolicyType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of appointment assignment policy. Valid value is:
- **Possible values:**
  - **loadBalancing**

### utilizationFactor

- **Type:** UtilizationFactor (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Specifies the count type for the resource utilization.
- **Possible values:**
  - **NumberOfAppointments**
  - **TotalAppointmentDuration**

## Declarative Metadata Sample Definition

The following is an example of an appointmentAssignmentPolicy component.

```
<?xml version="1.0" encoding="UTF-8"?>
<AppointmentAssignmentPolicy xmlns="http://soap.sforce.com/2006/04/metadata">
   <masterLabel>loadBalancing Assignment Policy</masterLabel>
   <policyType>loadBalancing</policyType>
   <policyApplicableDuration>Weekly</policyApplicableDuration>
   <utilizationFactor>TotalAppointmentDuration</utilizationFactor>
</AppointmentAssignmentPolicy>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
 <Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <types>
     <members>sample</members>
     <name>AppointmentAssignmentPolicy</name>
   </types>
   <version>53.0</version>
 </Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

