---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6484d2ad26fddcf501d2d54f8713cfbc6be4707ad54bb6d94c533152b13622cb
title: wkdw__EmployeeToPersonAccountFldMap__mdt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wkdw-sforce-api-objects-employeetopersonaccountfldmap__mdt.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkdw-sforce-api-objects-employeetopersonaccountfldmap__mdt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dc04e03ff7dcabc1a7260be95c1801591f6f19dc4e29c0f506e4bc6d340dca4
products:
  - Work.com
---

# wkdw\_\_EmployeeToPersonAccountFldMap\_\_mdt

Defines the field mapping when creating person account records from employee records in Employee Concierge. This custom metadata type is available in orgs that have Employee Concierge installed in API version 51.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`

## Fields

| Field                    | Type    | Properties                               | Description                                                                                                                                       |
| ------------------------ | ------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| wkdw\_\_IsActive\_\_c    | boolean | Defaulted on create, Filter, Group, Sort | Indicates whether the mapping between this specific employee and person account is active or not. By default, the value for this field is `true`. |
| wkdw\_\_SourceField\_\_c | text    | Filter, Group, Sort                      | The employee record field that maps to the specified target field on the person account record.                                                   |
| wkdw\_\_TargetField\_\_c | text    | Filter, Group, Sort                      | The person account field that maps to the specified source field on the employee record. This field is unique within your organization.           |

## Usage

Employee Concierge uses the Case object for storing and managing data related to employee support tickets. Data from employee records can’t, however, be directly associated with cases. To associate employee data with tickets, Employee Concierge uses person accounts. The custom metadata type wkdw\_\_EmployeeToPersonAccountFldMap\_\_mdt maps data from the employee records to person account records.

The related person field (RelatedPersonId) on an employee record links employees and person accounts. To review the default mapping between employee fields and person account fields, see [Salesforce Help: Employee to Person Account Field Mapping](https://help.salesforce.com/articleView?id=service.ec_employees_person_accounts_mapping.htm&type=5).

**See Also**

- [Employee](https://developer.salesforce.com/docs/service/workdotcom-dev/guide/sforce-api-objects-employee.md)
