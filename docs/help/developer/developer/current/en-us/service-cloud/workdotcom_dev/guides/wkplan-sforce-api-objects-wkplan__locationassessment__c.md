---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0abc8c79d4371bf07f95a95355799a7a397259c5fbe5489e6e5d79b0ff1da66f
title: wkplan__LocationAssessment__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wkplan-sforce-api-objects-wkplan__locationassessment__c.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkplan-sforce-api-objects-wkplan__locationassessment__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18dd602627dc1aaaf07b3a14388b77bd76d37d4305d965930f1a37abdfe8bd03
products:
  - Work.com
---

# wkplan\_\_LocationAssessment\_\_c

Stores data for metrics used to evaluate location risk during a crisis, such as the COVID-19 pandemic, including hospital capacity and public guidelines for operating safely. This object is installed as a part of the Workplace Strategy Planner managed package. This object is available in API version 50.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

| Field                                | Type      | Properties                                              | Description                                                                                                                                                                                                                          |
| ------------------------------------ | --------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| LastReferencedDate                   | dateTime  | Filter, Nillable, Sort                                  | The timestamp for when the current user last viewed a record related to this record.                                                                                                                                                 |
| LastViewedDate                       | dateTime  | Filter, Nillable, Sort                                  | The timestamp for when the current user last viewed this record. A null value can mean the record was only referenced and not viewed.                                                                                                |
| Name                                 | string    | Autonumber, Defaulted on create, Filter, idLookup, Sort | The name of the location assessment record. By default, Salesforce assigns location assessment records the prefix LA- and a number, such as LA-125.                                                                                  |
| wkplan\_\_BusinessGuidelines\_\_c    | textarea  | Create, Nillable, Update                                | The business priorities and operating guidelines, policies, or requirements for a location. For example, guidelines could be about capacity limitations, using physical barriers, or mandatory distances between employees.          |
| wkplan\_\_BusinessPriorityScore\_\_c | double    | Create, Filter, Nillable, Sort, Update                  | A number (0 to 100) set by your organization that indicates the importance of this location being open and operating. The priority could be any business need, such as sales or production. A higher score means a greater priority. |
| wkplan\_\_Crisis\_\_c                | reference | Create, Filter, Group, Sort                             | The specific crisis that is measured by the related crisis metrics. This field refers to the Crisis object.                                                                                                                          |
| wkplan\_\_HospitalCapacity\_\_c      | percent   | Create, Filter, Nillable, Sort, Update                  | Percentage of intensive-care units, hospital beds, or other medical amenities available for patient care.                                                                                                                            |
| wkplan\_\_Location\_\_c              | reference | Create, Filter, Group, Sort                             | The workplace affected by a crisis. This field refers to the Location object.                                                                                                                                                        |
| wkplan\_\_RegionalGuidanceScore\_\_c | double    | Create, Filter, Nillable, Sort, Update                  | A number (0 to 100) set by your organization that indicates the restrictiveness of local public policies and operating guidelines. A higher score means that there are more or stronger restrictions.                                |
| wkplan\_\_RegionalGuidance\_\_c      | textarea  | Create, Nillable, Update                                | Details on opening phases, conditions, or restrictions that are set by a local governing body or political leader.                                                                                                                   |

## Usage

The following fields provide context and data for some crisis metrics within Workplace Strategy Planner. Your organization must provide the data for these fields:

- wkplan\_\_BusinessGuidelines\_\_c
- wkplan\_\_BusinessPriorityScore\_\_c
- wkplan\_\_HospitalCapacity\_\_c
- wkplan\_\_RegionalGuidanceScore\_\_c
- wkplan\_\_RegionalGuidance\_\_c

For more details, see Salesforce Help: Understand Workplace Strategy Planner Criteria, Metrics, and Thresholds in Salesforce Help.

**See Also**

- [wkplan\_\_CrisisMetric\_\_c](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkplan-sforce-api-objects-wkplan__crisismetric__c.md)
- [wkplan\_\_CrisisMetricThreshold\_\_c](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkplan-sforce-api-objects-wkplan__crisismetricthreshold__c.md)

- [Location](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-sforce-api-objects-location.md)
