---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eca7d0fee803764e0aae51242d2f96a24421f4201aed94731973783ff60c9932
title: Named Credential Authentication for Ad Audiences Activation Targets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ad_audiences_named_credential.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ad_audiences_named_credential.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a2ef23115a92278db8d8f138f09ac8ccfdf5edafda198758a75e0ae30357194
description: Use a named credential to create activation targets manually or programmatically through a single authenticated connection to an Ad Audiences partner platform.
products:
  - Data 360
release: "264"
---
# Named Credential Authentication for Ad Audiences Activation Targets

Use a named credential to create activation targets manually or programmatically through a single authenticated connection to an Ad Audiences partner platform.

## Considerations

When configuring named credentials for activation targets, keep these requirements in mind.

- Create a separate named credential for Segment Activation and CAPI targets because each activation type requires distinct OAuth scopes and permissions.
- Reuse a named credential for multiple activation targets when each target connects to a different partner ad account or data space. Duplicate targets for the same ad account aren't supported.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Named credentials are available only for [LinkedIn Activation Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-linkedinadaudiences-connector.html).

## Sample Scenario

Acme Global runs regional LinkedIn ad campaigns across three separate ad accounts in LinkedIn Campaign Manager:

- Acme North America (Ad Account #101)
- Acme EMEA (Ad Account #202)
- Acme APAC (Ad Account #303)

The Marketing Operations Manager's LinkedIn credentials (`marketing-ops@example.com`) have admin permissions for all three ad accounts. Instead of authenticating three separate times, the manager creates one named credential for LinkedIn Ads segment activation and uses it to create one activation target for each ad account in Data 360 or through Connect API.

- **[Create a Named Credential for Ad Audiences Activation Targets](https://help.salesforce.com/s/articleView?id=data.c360_a_ad_audiences_create_named_credential.htm&release=264.0.0&type=5)**  
    Create a named credential to authenticate to an Ad Audiences partner platform. Use the credential to create activation targets for the same destination with the same login credentials. You need separate named credentials for segment activation and CAPI activation targets.