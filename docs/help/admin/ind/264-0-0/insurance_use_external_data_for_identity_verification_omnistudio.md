---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47cb03f8799e4620274682dfa1df21abbc59988de81e119c1f0d271d45a72565
title: Use External Data for Identity Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_use_external_data_for_identity_verification_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_use_external_data_for_identity_verification_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3465693dd8bd6f31d06484cdca133e230a8c1ca52754029e65e0887cfe3d436f
description: If the data required to verify a caller resides outside of Salesforce, configure the identity verification process to use data from an external source.
products:
  - Insurance
release: "264"
---
# Use External Data for Identity Verification

If the data required to verify a caller resides outside of Salesforce, configure the identity verification process to use data from an external source.

When displaying information from external data sources on the identity verification screen, make sure that you don’t show any sensitive or confidential information. Your Apex class must either mask sensitive information or only partially display the information. For example, you may want to show only the last four digits of social security numbers (SSN) or account numbers and mask the rest.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

To disconnect from an external data source, remove all authentication information, data source connection details and mappings, as well as any other dependent configuration.

1. Create an Apex class.
    
    The Apex class implements the identity verification process methods for building verification context, searching for caller records, and getting verification data.
2. Create an Identity Verification Process Definition record.
    
    As you already know, a process definition record links an identity verification process configuration to the identity verification flow.
3. Create an Identity Verification Process Detail record that looks up to the process definition record.
    
    In the process detail record, set the values of the required fields and specify the Apex class that you’ve created. Select External as the data source.
    
    The Apex class overrides any other detail that you specify.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    If you’re using the Verify Customer Identity flow template, you can’t use object-based search with an external data source.
4. Create an identity verification flow.
5. Make the flow available to your users.