---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cc782ab8d0ead1a2523e250b02ab08425876338e782a8fe564b81f560766b22
title: EDA Feature Telemetry
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_eda_feature_telemetry.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_eda_feature_telemetry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82329b96b5940ae8baee0e3802f317eae48b2c6140bea93915f3b91db55fbdd6
description: Learn how Salesforce collects EDA Feature Telemetry data to understand the level of usage and adoption of various EDA features.
products:
  - Education
release: "264"
---
# EDA Feature Telemetry

Learn how Salesforce collects EDA Feature Telemetry data to understand the level of usage and adoption of various EDA features.

- **[Feature Telemetry](https://help.salesforce.com/s/articleView?id=sfdo.eda_eda_feature_telemetry.htm&release=264.0.0&type=5)**  
    Education Data Architecture Feature Telemetry collects feature and usage metrics when customers use our products.

## Feature Telemetry

Education Data Architecture Feature Telemetry collects feature and usage metrics when customers use our products.

This information provides us with valuable insight into how Education Data Architecture is used by our customers. We use this information to understand the level of usage and adoption of various Education Data Architecture features. **No personally identifiable information is collected through Education Data Architecture Feature Telemetry**. We only collect information about what features an organization has enabled or not.

Three data types can be collected: Boolean (True/False), Integer, and Date. Education Data Architecture Feature Telemetry data is collected during the push upgrade process.

### Accounts and Naming

- How many orgs are using the Administrative Account model as the default setting?
- How many orgs are using the Household Account model as the default setting?
- How many orgs are using an Administrative Account custom naming format?
- How many orgs are using a Household Account custom naming format?
- How many Administrative Accounts exist in the org?
- How many Household Accounts exist in the org?
- Is automatic household naming enabled?
- How many orgs are using Household Account in the Accounts Without Contacts setting?
- How many orgs are using Academic Program in the Accounts Without Contacts setting?
- How many orgs are using Educational Institution in the Accounts Without Contacts setting?
- How many orgs are using Business Organization in the Accounts Without Contacts setting?
- How many orgs are using University Department in the Accounts Without Contacts setting?
- How many orgs are using Automatically Rename Household Accounts?
- How many orgs have enabled Automatically Rename Household Accounts?

### Affiliations

- How many orgs are using the Affiliations Related to Deleted Program Enrollments setting?
- How many orgs are using the Affiliation Start Date setting?
- How many orgs are using the Affiliation End Date setting?

### Relationships

- How many auto-create relationship rules exist in this org for Campaign Members?
- How many auto-create relationship rules exist in this org for Contacts?
- How many orgs are using Value Inversion relationships?

### Seasonal Address

- How many Seasonal Addresses exist in the org?
- How many Seasonal Addresses were created in the last 12 months?

### System Information

- How many orgs have one or more user-managed TDTM classes?
- How many orgs have disabled one or more EDA TDTM classes?
- Is EDA error handling enabled in this org?
- Are error logs being stored in this org?
- How many orgs have All Sys Admin selected for the Error Notifications Recipients setting?

### Other Metrics

- How many active record types does an org have for Course Connection?
- How many records of the following types does this org have?
    
    - Errors
    - Program Plans
    - Plan Requirements
    - Course Connections
    - Course Offering Schedules
    - Term Grades
    - Facilities

- How many orgs aren't using the Extended Description field on the Course object?
- How many orgs have old values in the Ethnicity field on the Contact object?
- How many orgs aren't using Course Connections?
- When was Settings Health Check last run?
- How many auto-enrollment mappings are there for Program Enrollment?
- How many orgs are using the Application Window Validation setting?