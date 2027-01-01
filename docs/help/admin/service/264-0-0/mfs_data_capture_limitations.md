---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e68841857a4b7163e356e8a41ea6c433c6065406114864fab577191fc3617f7
title: Data Capture Limitations and Guidelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_data_capture_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5091814170da2ed7fec33d8d3d5e934382afe4ef3a8d19a884ce58f4ea03843
description: Learn more about Data Capture limitations and best practices.
products:
  - Field Service
release: "264"
---
# Data Capture Limitations and Guidelines

Learn more about Data Capture limitations and best practices.

Data Capture has the following limitations.

## Flow Structure and Data Operations

- Create, update, or delete operations can only be added to the end of the flow. You can’t add screens after or between any Create, Update, or Delete operations. Create, Update, and Delete operations can be in any order, as long as they are all at the end of the flow.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note This constraint protects the integrity of offline functionality. Create, Update, and Delete operations can only be executed while a mobile worker is online. When a mobile worker is offline, these operations can’t execute until the mobile worker is online again.
- Create Records, Get Records, Update Records, Delete Records operations can only be used to retrieve records of User Interface API enabled objects. You can find a list of supported objects at [All Supported Objects](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_all_supported_objects.htm).
- Get Records operations can only be used to retrieve records of User Interface API enabled objects. You can find a list of supported objects at [All Supported Objects](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_all_supported_objects.htm).
- Subflows are supported, but you can’t use Create, Update, or Delete operations with them.

## Flow Screen Components

- Custom LWCs aren’t supported.
- Components with choices (Choice, Collection Choice Set, or Record Choice Set) can only be configured with Text data types.
- Choice sets don't store additional fields to variables.
- Repeater components support up to 30 instances.
- Repeater rows can’t reference values from other rows in the same Repeater. To validate values across rows, add a Loop element after the screen to iterate through the collection.
- The Signature, Upload File, and Upload Image components don’t work when using the Flow Builder in Debug or Run mode.
- The Upload Image, Upload File, Matrix, Lookup, Signature, Single Image Preview, and Multiple Image Preview components don’t support Voice to Form.
- When you save a flow with LLM Targetable selected, Flow Builder shows the LLM Context field for all data capture components. For components that don’t support voice to form, the field has no effect at runtime.
- On forms with conditional visibility, mobile workers must speak the answers that trigger conditional fields so that Voice to Form can reveal and fill those fields. If Voice to Form can’t map a spoken value to any field, it shows that value for the mobile worker to review.
- The Display Text component doesn’t support custom URL scheme links, for example, comgooglemaps:// for opening external apps.

## Variables and Formulas

- Only the following global variables are supported: $Api, $Label, $Organization, $Profile, $System, $User, $UserRole) and ($Flow.CurrentDate, $Flow.CurrentDateTime, $Flow.InterviewStartTime, $Flow.InterviewGuid. To learn more about global variables, see [Flow Resources: Global Variables](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_global_variables.htm&type=5&language=en_US).
- Collection variables aren’t supported for conditional visibility.
- When Record, Date & Time, and Date collection variables are created they can’t use the contains operator in Decision elements.
- Only these formula options are supported: ABS, ADDMONTHS, AND, BEGINS, BLANKVALUE, CASE, CEILING, CONTAINS, DATE, DATETIMEVALUE, DATEVALUE, DAY, EXP, FIND, FLOOR, IF, ISBLANK, ISNULL, ISNUMBER, ISPICKVAL, LEFT, LEN, LN, LOG, LOWER, MAX, MCEILING, MFLOOR, MID, MIN, MOD, MONTH, NOT, NOW, NULLVALUE, NUMBER, OR, REGEX, RIGHT, ROUND, SQRT, STRING\\\_LITERAL, SUBSTITUTE, TEXT, TODAY, TRIM, UPPER, VALUE, WEEKDAY, YEAR.

## Validation and Error Messages

- Error messages for validation issues can’t reference elements from another screen.

## Performance

- You can’t upload files larger than 100 MB. To compress image files, see [Media Utils](https://developer.salesforce.com/docs/component-library/bundle/lightning-media-utils/documentation) in the Lightning Web Components Developer Guide.
- To avoid performance issues, use Data Capture on phones with more than 4GB of RAM.
- To avoid performance issues, don't upload more than 10 files or images at a time.
- To avoid performance issues, break down complex forms that use a single screen, into multiple screens.

## Permissions and Licenses

- Only admin profiles and users with Manage Flow permissions can associate a Data Capture flow to the junction object.
- Generating PDFs for completed Data Capture forms is available only for Unlimited Edition users.
- For Get Records, you can sort a maximum of 2000 records. If you are looking for a specific record, you can use filters or sort order to improve the sort speed.

## General Limitations

- Data Capture is supported only on the Field Service mobile app.
- Custom footer button labels aren’t supported.
- Data Capture flows launched from a quick action don’t create a Form record. The quick action attaches the flow directly to the object, without the Form junction object. Without a Form record, these forms don’t appear on the Forms tab.
- Data Capture flows launched from a quick action don’t support pause and resume from the Forms tab or PDF generation from the Forms related list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note Auto-resume within the same quick action works. If a user closes the flow midway and reopens the same quick action, then the flow resumes where they left off.
- The Pause button has no effect in a Data Capture flow launched from a quick action.

## Deep Links

- When you use deep links, the URL must be less than 2000 characters.
- To open a form cleared of the values from a previous session, add the fsl\_\_restart=true parameter to the deep link that your external app uses to open the form. Without this parameter, the form reopens with the values from the previous session.