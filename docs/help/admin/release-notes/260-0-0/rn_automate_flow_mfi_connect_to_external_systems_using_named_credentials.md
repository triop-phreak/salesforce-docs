---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b551f54ed78cd1f8cfc98c056269266b486d87ef3d56a68a29db0143369a72e
title: Authenticate Third-Party Connector Connections with Named Credentials (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_mfi_connect_to_external_systems_using_named_credentials.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_mfi_connect_to_external_systems_using_named_credentials.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c96c84655fcc4cab7ad63935dccae308f0113a5a39bc38339d8bb51794a9da4b
description: Select and reuse pre-existing named credentials to external systems when setting up a third-party connection in the Automation app's Integrations tab. This option simplifies integration with high-security external systems.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Authenticate Third-Party Connector Connections with Named Credentials (Generally Available)

Select and reuse pre-existing named credentials to external systems when setting up a third-party connection in the Automation app's Integrations tab. This option simplifies integration with high-security external systems.

**Where:** This change applies to Salesforce Classic and Lightning Experience in Professional (with API access add-on), Performance, Enterprise, Unlimited editions with the MuleSoft for Flow: Integration add-on license and Agentforce 1 editions. Verify Agentforce 1 edition feature availability with your account executive.

**Who:** To use this feature, an admin must select the Enable the Automation Lightning App process automation setting. Users need one of these permissions: Create or Edit Flows or View Flows. Users who aren’t system admins also require the App Framework Manage Template permission.

**Why:** To simplify and standardize your security, MuleSoft for Flow: Integration third-party connectors now support authentication with named credentials. Use your existing named credential authentication strategies directly within the Integration tab.

To comply with [Federal Information Processing Standards (FIPS)](https://help.salesforce.com/s/articleView?id=ind.government_cloud_encryption_and_compliance.htm&language=en_US) standards, all third-party connectors in a Beta release and these Generally Available third-party connectors aren't available in [Government Cloud](https://help.salesforce.com/s/articleView?id=ind.government_cloud_overview.htm&language=en_US) environments:

- Abstract Email Validator
- Abstract Phone Validator
- Alfresco
- Anthropic
- Cisco Meraki
- Kaseya VSA
- Pluralsight
- Salesforce Commerce Cloud
- SurveyMonkey

For more information, see the reference page for the specific [third-party connector](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_connectors.htm&language=en_US) Connectors in a Beta release have (Beta) appended to their names.

**How:** To use this feature, first create or use an existing and authenticated [named credential with external credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_named_creds_and_ext_creds.htm&language=en_US).

To ensure a successful connection for use in a flow, use only one principal for each named credential.

- Use the same name for the named credential and its related objects, such as the external credential and external authentication identity providers. Labels for these objects can differ.
- Assign the user creating the connection the required user permission for the principal. Without this permission, the connection test fails and the connection remains inactive.

For connection authentication with a named credential:

- Manage the named credential’s read-only details in Setup instead of the Integrations tab.
- Perform reconnections for the named credential in Setup because the Reconnect button isn’t visible on the Details page.
- Delete associated named credentials in Setup. Deleting a connection doesn't remove the credential.

Next, to connect to an external system with a named credential, open the Automation app and select the **Integrations** tab. Choose a method to create a connection: either select a third-party connector from the Get Started with Connectors section or click **New Connection**, select a connector, and click **Next**. Create a connection with an existing named Credential.