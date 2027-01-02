---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18bb0db43b19448419e915fee7e6c274ed1296ea5a0a70932967567bab02c5be
title: Learning Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/requests/connect-requests-learnin.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-learnin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9bcd359f7baa2bf33aa9e2353707af4d827fb6a0518f9a609cf3902ae660293a
products:
  - Education
---

# Learning Input

Input representation of the details that define an instructional object, which can be made available as a course, program, or an on-site experience for a contact.

## JSON Example


```nolang
{
"type": "Learning Course",
        "name": "Advanced Data Structures and Algorithms",
        "provider": "001LT000009puL0YAI",
        "description": "This course covers advanced concepts in data structures and algorithms, with a focus on efficient problem-solving and coding techniques.",
        "courseLevelDescription": "Graduate-level course focusing on advanced data structures and algorithms.",
        "subjectAbbreviation": "CS",
        "fieldOfStudy": "Computer Science",
        "courseNumber": 601,
        "active": true,
        "activeFromDate": "2024-09-01T00:00:00.00Z",
        "activeToDate": "2025-12-31T23:59:62.00Z",
        "duration": 4,
        "durationUnit": "Credit Hours",
        "cipCode": "11.0101",
        "academicLevel": "Graduate"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`academicLevel`|String|Academic level of the learning.<br/>Applicable for both learning program and learning course.|Optional|62.0|
|`active`|Boolean|Indicates whether the learning is active (`true`) or not (`false`).<br/>Applicable for both learning program and learning course.|Optional|62.0|
|`active​FromDate`|String|Start date of the learning's active period.<br/>Applicable for both learning program and learning course.|Optional|62.0|
|`activeToDate`|String|End date of the learning's active period.<br/>Applicable for both learning program and learning course.|Optional|62.0|
|`cipCode`|String|Classification of the instructional programming code that identifies the program or field of study.<br/>Applicable for both learning program and learning course.|Optional|62.0|
|`courseLevel​Description`|String|General type or level of instruction provided by the learning course.<br/>Applicable for learning course only.|Optional|62.0|
|`courseNumber`|String|Numeric ID of the course.<br/>Applicable for learning course only.|Optional|62.0|
|`description`|String|Description of the learning.<br/>Applicable for both learning program and learning course.|Optional|62.0|
|`duration`|Double|Allocated duration to complete the learning.<br/>Applicable for both learning program and learning course.|Optional|62.0|
|`durationUnit`|String|Unit of the duration that’s allocated to complete the learning.<br/>Applicable for both learning program and learning course.|Optional|62.0|
|`fieldOfStudy`|String|Field of study of the learning course.<br/>Applicable for learning course only.|Optional|62.0|
|`learningId`|String|ID of the learning.<br/>Applicable for both learning program and learning course.|Required|62.0|
|`learningCourse​CustomFields`|Map\<String, Object>|Custom fields on the learning course.<br/>Applicable for learning course only.|Optional|62.0|
|`learning​CourseId`|String|ID associated with the learning course.<br/>Applicable for learning course only.|Optional|62.0|
|`learningProgram​CustomFields`|Map\<String, Object>|Custom fields on the learning program.<br/>Applicable for learning program only.|Optional|62.0|
|`learning​ProgramId`|String|ID associated with the learning program.<br/>Applicable for learning program only.|Optional|62.0|
|`name`|String|Name of the learning.<br/>Applicable for both learning program and learning course.|Optional|62.0|
|`provider`|String|Account foreign key identifier of the institution that provides the learning.<br/>Applicable for both learning program and learning course.|Optional|62.0|
|`subject​Abbreviation`|String|Abbreviation for the subject of the learning course.<br/>Applicable for learning course only.|Optional|62.0|
|`topLevel​Program`|Boolean|Indicates whether the learning program is a top-level program (`true`) or not (`false`).<br/>Applicable for learning program only.|Optional|62.0|
|`type`|String|Type of learning record.<br/>Valid values are:<br/><ul><li>`Learning Program`</li><li>`Learning Course`</li></ul><br/>Applicable for both learning program and learning course.|Required|62.0|

