---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbd1eefaa163c6bf2a3445fd8a70c0573de6b490d784b5c18df6147bdb1da815
title: Limit Declarative Access
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-security-guest-users-declarative-access.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-security-guest-users-declarative-access.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7d00ee76d6771b982280f4b561a7f27a11e79d20473ad11a01e2c52dbfa824a
products:
  - Experiences
---

# Limit Declarative Access

Granting permission to view an object allows external users to view that object using standard controllers. Standard controllers are available in Experience Builder sites and Salesforce Tabs + Visualforce sites that have Lightning features enabled. These controllers grant access based solely on the platform declarative permissions.

Grant declarative access to create, view, modify, or delete only those objects for which external users are allowed to access without mediation via your controller. The Salesforce platform includes standard controllers that can be used to create, read, update, or delete data. Standard UI controllers enforce the declarative access policies encoded in the platform’s sharing rules, in the create, read, update, and delete (CRUD) permissions, and in field-level security (FLS). If you grant permissions to an external user to view or update an object, they’re able to perform the operation. Don’t grant excessive permissions to any object if you don’t want those permissions exercised.

