---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eec39906630c0b95562376b5bcdbf3336d03df08dbe684aa9ec73aac3f24566f
title: wkdw__OnboardingTemplateTask__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-hr-sforce-api-objects-wkdw__onboardingtemplatetask__c.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-hr-sforce-api-objects-wkdw__onboardingtemplatetask__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7207f8a81478b890da71b1913b60af69fcd243dff2080772177aa250b9ac377a
products:
  - Work.com
---

# wkdw\_\_OnboardingTemplateTask\_\_c

Represents a custom object that is a junction object which serves to join a transition task to a transition plan.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

<sfdocstbl><table><col /><col /><col /><col /><thead><tr><th>Field</th><th>Type</th><th>Properties</th><th>Description</th></tr></thead><tbody><tr><td>LastReferencedDate</td><td>dateTime</td><td>Filter, Nillable, Sort</td><td>The timestamp for when the current user last viewed a record related to this record.</td></tr><tr><td>LastViewedDate</td><td>dateTime</td><td>Filter, Nillable, Sort</td><td>The timestamp for when the current user last viewed this record. A null value can mean that the record was only referenced and not viewed.</td></tr><tr><td>Name</td><td>string</td><td>Autonumber, Defaulted on create, Filter, idLookup, Sort</td><td>The name of the junction record. This is a system field and not explicitly created.</td></tr><tr><td>wkdw\_\_Description\_\_c</td><td>string</td><td>Create, Filter, Group, Nillable, Sort, Update</td><td>The description of the template and associated tasks that comprise a transition plan. This field is available in API version 56.0 and later.</td></tr><tr><td>wkdw\_\_EffectiveDateOffset\_\_c</td><td>double</td><td>Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update</td><td><p>The number of offset days relative to the transition plan's effective date that is used to set the due date for the transition tasks. Positive and negative numbers are allowed. This field is available in API version 56.0 and later.</p><p>Possible values are:</p><ul><li><p>Employee</p></li><li><p>Manager</p></li></ul><p>The default value is Employee.</p></td></tr><tr><td>wkdw\_\_IndividualUser\_\_c</td><td>reference</td><td>Create, Filter, Group, Nillable, Sort, Update</td><td>This field is reserved for future use.</td></tr><tr><td>wkdw\_\_OnboardingTask\_\_c</td><td>reference</td><td>Create, Filter, Group, Sort, Update</td><td>The onboarding task that is joined to the transition plan template. This field is available in API version 56.0 and later.</td></tr><tr><td>wkdw\_\_OnboardingTemplate\_\_c</td><td>reference</td><td>Create, Filter, Group, Sort</td><td>The template ID used to join the task with the template. This field is available in API version 56.0 and later.</td></tr><tr><td>wkdw\_\_Queue\_\_c</td><td>string</td><td>Create, Filter, Group, Nillable, Sort, Update</td><td>This field is reserved for future use.</td></tr><tr><td>wkdw\_\_TaskOwnerType\_\_c</td><td>picklist</td><td>Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update</td><td><p>The type of user who completes a task assigned to them. This field is available in API version 56.0 and later.</p><p>Possible values are:</p><ul><li><p>Employee</p></li><li><p>Manager</p></li></ul><p>The default value is Employee. This field is available in API version 56.0 and later.</p></td></tr></tbody></table></sfdocstbl>
