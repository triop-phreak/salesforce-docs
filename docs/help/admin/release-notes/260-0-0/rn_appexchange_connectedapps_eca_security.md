---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45b5fd631e310eda318087cc9125f80338d960696005923e0a666c3907f84f7f
title: Secure Your Connected App and External Client App Solutions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_appexchange_connectedapps_eca_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_appexchange_connectedapps_eca_security.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcf7c1ac508bd734a0f61f6a13ee9a58f65b53456ce5d773a5133ec95c8fb9bc
description: All AppExchange Partners must follow new security requirements for Connected App (CA) and External Client App (ECA) solutions to ensure the highest level of trust and security for Customer Data. These requirements apply to any Connected App or External Client App that is included or used in connection with a Partner Application, provided or created by the Partner, and in use by more than two customer production orgs. These updates include mandatory Proof Key for Code Exchange (PKCE) and Refresh Token Rotation (RTR) enablement to prevent authorization code interception and token theft. Implementing these standards ensures these CAs or ECAs meet the latest Salesforce security protocols and safeguard Customer Data. Failure to comply may result in the Partner Application’s AppExchange de-listing and/or Salesforce’s temporary or permanent suspension of the Partner Application’s interoperation with Salesforce’s services.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Secure Your Connected App and External Client App Solutions

All AppExchange Partners must follow new security requirements for Connected App (CA) and External Client App (ECA) solutions to ensure the highest level of trust and security for Customer Data. These requirements apply to any Connected App or External Client App that is included or used in connection with a Partner Application, provided or created by the Partner, and in use by more than two customer production orgs. These updates include mandatory Proof Key for Code Exchange (PKCE) and Refresh Token Rotation (RTR) enablement to prevent authorization code interception and token theft. Implementing these standards ensures these CAs or ECAs meet the latest Salesforce security protocols and safeguard Customer Data. Failure to comply may result in the Partner Application’s AppExchange de-listing and/or Salesforce’s temporary or permanent suspension of the Partner Application’s interoperation with Salesforce’s services.

**Where:** Any Connected App or External Client App that is included or used in connection with a Partner Application, provided or created by the Partner, and in use by more than two customer production orgs.

**When:** Mandatory security requirements must be implemented for any CAs/ECAs by May 11, 2026.

**Why:** Detailed security configurations like RTR and PKCE provide critical defense layers against threat actors.

**How:** For any Partner Applications with CAs or ECAs that are included or used in connection with a Partner Application, provided or created by the Partner, and in use by more than two customer production orgs, update your CA or ECA definitions to enable PKCE and Refresh Token Rotation within your app configurations and implement relevant changes in the client code.

#### See Also

- [Connected App and External Client App Security Requirements for AppExchange](https://help.salesforce.com/s/articleView?id=005232552&type=1&language=en_US)