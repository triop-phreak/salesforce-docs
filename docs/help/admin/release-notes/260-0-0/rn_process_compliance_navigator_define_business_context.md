---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d019545ac6d475553edb84b28d2d6093d242f737b28808dd320f2cab8047cb6
title: Streamline Data Access with Context Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_process_compliance_navigator_define_business_context.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_process_compliance_navigator_define_business_context.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05ca142db9377bf7943ea4f858f225624ecca4f46cb091d771b377d0e37f5e71
description: Define business context in your validation procedures with context definitions. A context definition acts as a structured data layer and translator that organizes data so that you can easily map and access relevant information across multiple objects. For example, to enforce compliance and prevent customer harassment, debt collection agencies must follow regulations that limit the number of times that they can call a customer. By using a context definition, you can now validate contact data, such as call frequency and time zone fields, before an agent initiates a call. The validation procedure passes in contact record data to validate it for compliance, ensuring agents adhere to all call limitations.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Streamline Data Access with Context Definitions

Define business context in your validation procedures with context definitions. A context definition acts as a structured data layer and translator that organizes data so that you can easily map and access relevant information across multiple objects. For example, to enforce compliance and prevent customer harassment, debt collection agencies must follow regulations that limit the number of times that they can call a customer. By using a context definition, you can now validate contact data, such as call frequency and time zone fields, before an agent initiates a call. The validation procedure passes in contact record data to validate it for compliance, ensuring agents adhere to all call limitations.

**Where:** This change applies to Lightning Experience in Developer, Enterprise, and Unlimited editions with Process Compliance Navigator.

**How:** Create a context definition by choosing nodes, defining their relationship, adding attributes, and applying context tags. Add the context definition context ID to the validation procedure.

#### See Also

- [_Salesforce Help_: Process Compliance Navigator: Configure a Validation Procedure (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_validation_procedure_configure.htm&language=en_US)