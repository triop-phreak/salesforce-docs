---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 370d81ce94d057873ca9968ef84711c846f7ea992e747e4c8db7bf0dc4db231c
title: Just-in-Time Provisioning Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_jit_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4ffd5c86d03e387b419fe12b1f8a7e3d16f0a0ed811f4ee6654320a6e0c1374
description: Error codes, descriptions, and details for SAML Just-in-Time (JIT) provisioning are returned in the URL parameters.
products:
  - Security
release: "264"
---
# Just-in-Time Provisioning Errors

Error codes, descriptions, and details for SAML Just-in-Time (JIT) provisioning are returned in the URL parameters.

This example shows a returned error when the JIT provisioning failed to create a user.

```
https://login.salesforce.com/identity/jit/saml-error.jsp?
ErrorCode=5&ErrorDescription=Unable+to+create+user&ErrorDetails=
INVALID_OR_NULL_FOR_RESTRICTED_PICKLIST+TimeZoneSidKey
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note

Salesforce redirects the user to a custom error URL if one is specified in your SAML configuration.

## Error Messages

  
| Code | Description | Error Details |
| --- | --- | --- |
| 1 | Missing Federation Identifier | MISSING\_FEDERATION\_ID |
| 2 | Mis-matched Federation Identifier | MISMATCH\_FEDERATION\_ID |
| 3 | Invalid organization ID | INVALID\_ORG\_ID |
| 4 | Unable to acquire lock | USER\_CREATION\_FAILED\_ON\_UROG |
| 5 | Unable to create user | USER\_CREATION\_API\_ERROR |
| 6 | Unable to establish admin context | ADMIN\_CONTEXT\_NOT\_ESTABLISHED |
| 8 | Unrecognized custom field | UNRECOGNIZED\_CUSTOM\_FIELD |
| 9 | Unrecognized standard field | UNRECOGNIZED\_STANDARD\_FIELD |
| 11 | License limit exceeded | LICENSE\_LIMIT\_EXCEEDED |
| 12 | Federation ID and username do not match | MISMATCH\_FEDERATION\_ID\_AND\_USERNAME\_ATTRS |
| 13 | Unsupported provision API version | UNSUPPORTED\_VERSION |
| 14 | Username change isn’t allowed | USER\_NAME\_CHANGE\_NOT\_ALLOWED |
| 15 | Custom field type isn’t supported | UNSUPPORTED\_CUSTOM\_FIELD\_TYPE |
| 16 | Unable to map a unique profile ID for the given profile name | PROFILE\_NAME\_LOOKUP\_ERROR |
| 17 | Unable to map a unique role ID for the given role name | ROLE\_NAME\_LOOKUP\_ERROR |
| 18 | Invalid account | INVALID\_ACCOUNT\_ID |
| 19 | Missing account name | MISSING\_ACCOUNT\_NAME |
| 20 | Missing account number | MISSING\_ACCOUNT\_NUMBER |
| 22 | Unable to create account | ACCOUNT\_CREATION\_API\_ERROR |
| 23 | Invalid contact | INVALID\_CONTACT |
| 24 | Missing contact email | MISSING\_CONTACT\_EMAIL |
| 25 | Missing contact last name | MISSING\_CONTACT\_LAST\_NAME |
| 26 | Unable to create contact | CONTACT\_CREATION\_API\_ERROR |
| 27 | Multiple matching contacts found | MULTIPLE\_CONTACTS\_FOUND |
| 28 | Multiple matching accounts found | MULTIPLE\_ACCOUNTS\_FOUND |
| 30 | Invalid account owner | INVALID\_ACCOUNT\_OWNER |
| 31 | Invalid portal profile | INVALID\_PORTAL\_PROFILE |
| 32 | Account change is not allowed | ACCOUNT\_CHANGE\_NOT\_ALLOWED |
| 33 | Unable to update account | ACCOUNT\_UPDATE\_FAILED |
| 34 | Unable to update contact | CONTACT\_UPDATE\_FAILED |
| 35 | Invalid standard account field value | INVALID\_STANDARD\_ACCOUNT\_FIELD\_VALUE |
| 36 | Contact change not allowed | CONTACT\_CHANGE\_NOT\_ALLOWED |
| 37 | Invalid portal role | INVALID\_PORTAL\_ROLE |
| 38 | Unable to update portal role | CANNOT\_UPDATE\_PORTAL\_ROLE |
| 39 | Invalid SAML JIT Handler class | INVALID\_JIT\_HANDLER |
| 40 | Invalid execution user | INVALID\_EXECUTION\_USER |
| 41 | Execution error | APEX\_EXECUTION\_ERROR |
| 42 | Updating a contact with Person Account isn’t supported | UNSUPPORTED\_CONTACT\_PERSONACCT\_UPDATE |

#### See Also

- [Just-in-Time Provisioning for SAML](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_about.htm&release=264.0.0&type=5 "Use Just-in-Time (JIT) provisioning to automatically create a user account in your Salesforce org the first time a user logs in with a SAML identity provider. JIT provisioning can reduce your workload and save time because you don’t provision users or create user accounts in advance.")
- [Just-in-Time SAML Assertion Fields for Portals](https://help.salesforce.com/s/articleView?id=xcloud.sso_jit_portal_requirements.htm&release=264.0.0&type=5 "With Just-in-Time (JIT) provisioning for portals, you can use a SAML assertion to create customer and partner portal users the first time they log in from an identity provider. Customer portals and partner portals aren’t available for new Salesforce orgs as of Summer ’13. Use JIT provisioning with Experience Cloud instead.")