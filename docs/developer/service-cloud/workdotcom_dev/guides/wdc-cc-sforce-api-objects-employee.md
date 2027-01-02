---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 764d215ac3cd9b94eef65a2dead685a71573cbff6dda1faaf4794e92e7519412
title: Employee
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-cc-sforce-api-objects-employee.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-sforce-api-objects-employee.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7ec36ce22008869927db100d5b699471530ac1bfc71d159378a4e8c874b1237
products:
  - Work.com
---

# Employee

Work.com uses the Employee standard object to track information about users who are students, volunteers, and other roles in addition to employees. Some managed packages also install custom fields for the Employee standard object.

A Location\_\_c field relates an employee (or user with another role) to a location.

## Custom Fields

<sfdocstbl><table><col /><col /><col /><col /><thead><tr><th>Field</th><th>Type</th><th>Properties</th><th>Description</th></tr></thead><tbody><tr><td>wkcc\_\_CurrentWellnessStatusAsOf\_\_c</td><td>dateTime</td><td>Create, Filter, Nillable, Sort, Update</td><td><p>Indicates the date and time of the last wellness status update for the employee. This field is updated automatically when the employee responds to a survey with their wellness status. Salesforce admins can update the field manually, when needed, along with or independently of the CurrentWellnessStatus standard field on Employee.</p><p>This field isn't part of the default Employee page layout. To add this field, edit the page layout for Employee.</p><p>This value is stored in GMT time but is shown to users in local time. Available in API version 50.0 and later.</p></td></tr><tr><td>wkcc\_\_IndividualRole\_\_c</td><td>picklist</td><td>Create, Filter, Group, Nillable, Restricted picklist, Sort, Update</td><td>Denotes the role of an individual to support sending surveys by role to one or more selected locations. The initial value is <code>Employee</code>, but you can add picklist values for the roles you need, such as <code>Student</code>, and set a default value. The values are available when you send a survey to a location, so you can focus the survey on individuals with the assigned role.</td></tr><tr><td>wkcc\_\_ReadyToReturn\_\_c</td><td>boolean</td><td>Create, Defaulted on create, Filter, Group, Sort, Update</td><td>Indicates whether an employee is ready to work at their assigned workplace location (<code>true</code>) or not (<code>false</code>). The default value is <code>false</code>. This field isn’t included by default on the employee page layout. Available in API version 50.0 and later.</td></tr><tr><td>wkdw\_\_DisplayName\_\_c</td><td>string</td><td>Aggregatable, Filter, Sort</td><td>Display name of the user. The value is a concatenation of <code>PreferredFirstName</code> and <code>LastName</code>. If <code>PreferredFirstName</code> doesn’t have a value, the formula field uses <code>FirstName</code> instead. Requires the Employee Workspace managed package.</td></tr></tbody></table></sfdocstbl>
