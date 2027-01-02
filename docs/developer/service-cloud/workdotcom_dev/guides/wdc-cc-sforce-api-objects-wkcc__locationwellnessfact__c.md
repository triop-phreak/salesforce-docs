---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9632b96803234bf55a5cd47ef9cf3d818b0c831f860e55681ea49bd68f68e19
title: wkcc__LocationWellnessFact__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-cc-sforce-api-objects-wkcc__locationwellnessfact__c.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-sforce-api-objects-wkcc__locationwellnessfact__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4587d978abca640f8dcfd771b67b02422e439c7ceb49f0fe5462f6ff778ce35d
products:
  - Work.com
---

# wkcc\_\_LocationWellnessFact\_\_c

Aggregates wellness counts by location and status. This object rolls up the location hierarchy, aggregating status counts for all employees directly linked to a location or linked to any record in that location’s descendent hierarchy. This object is available in orgs that have Work.com installed.

Location Wellness Facts are created and updated whenever Locations change, or Employee Crisis Assessments change, or Employees change locations. These records hold summaries to make dashboard queries more performant. Wellness fact records are created for each wellness status type for a particular location and include both the percent of employees and the count of employees in that wellness status bracket. Wellness facts also include the total employee count in that particular location, such that _Wellness Status Employee Count / Location Employee Count = Wellness Percent._

Directly related counts are maintained for level 1 locations. Cascading counts are maintained for level 1 and level 2 locations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

<sfdocstbl><table><col /><col /><col /><col /><thead><tr><th>Field</th><th>Type</th><th>Properties</th><th>Description</th></tr></thead><tbody><tr><td>Name</td><td>string</td><td>Autonumber, Defaulted on create, Filter, idLookup, Sort</td><td>The record name.</td></tr><tr><td>OwnerId</td><td>reference</td><td>Create, Defaulted on create, Filter, Group, Sort, Update</td><td>The ID of the user who currently owns this record. Default value is the user logged in to the API to perform the create.</td></tr><tr><td>wkcc\_\_ExternalId\_\_c</td><td>string</td><td>Create, Filter, Group, idLookup, Sort, Update</td><td>A unique identifier for the record in the format <code>["Cascade" + ":" +] &lt;Location Id&gt; + ‘:’ + &lt;Wellness Status&gt;</code>. The cascade prefix is only present in records that include child location wellness status values. This field is unique within your organization.</td></tr><tr><td>wkcc\_\_LocationEmployeeCount\_\_c</td><td>double</td><td>Create, Filter, Sort, Update</td><td>The total count of employees regardless of wellness status.</td></tr><tr><td>wkcc\_\_LocationLevel\_\_c</td><td>double</td><td>Filter, Nillable, Sort</td><td>The related location's location level.</td></tr><tr><td>wkcc\_\_Location\_\_c</td><td>reference</td><td>Create, Filter, Group, Nillable, Sort, Update</td><td>The related Location.</td></tr><tr><td>wkcc\_\_NeedsReaggregation\_\_c</td><td>boolean</td><td>Create, Defaulted on create, Filter, Group, Sort, Update</td><td><p>Indicates to a batch process that wellness status data (specifically, employee counts with each status) must be reaggregated (true).</p><p>This field is reset to <code>false</code> after the batch process reaggregates the data.</p><p>This field is available in orgs that have Workplace Command Center 4.2 and later installed.</p></td></tr><tr><td>wkcc\_\_WellnessPercent\_\_c</td><td>percent</td><td>Filter, Nillable, Sort</td><td>The percent of the location’s employees that are in the wellness status.</td></tr><tr><td>wkcc\_\_WellnessStatusEmployeeCount\_\_c</td><td>double</td><td>Create, Filter, Sort, Update</td><td>The count of employees having the wellness status.</td></tr><tr><td>wkcc\_\_WellnessStatus\_\_c</td><td>string</td><td>Create, Filter, Group, Sort, Update</td><td>The wellness status for the employee.</td></tr></tbody></table></sfdocstbl>
