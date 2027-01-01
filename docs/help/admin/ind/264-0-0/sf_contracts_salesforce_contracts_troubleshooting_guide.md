---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e1321dbacc4f85acd72e46a5f7e5965369700a3405adc8ddfa96678e368217f
title: Salesforce Contracts Troubleshooting Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_salesforce_contracts_troubleshooting_guide.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_salesforce_contracts_troubleshooting_guide.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 801c432c608c88ab816c76ac43e629c2267abc750ae3c777d4187fb1c1bbcdfa
description: Tips for troubleshooting user access and permissions related to Salesforce Contracts.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Salesforce Contracts Troubleshooting Reference

Tips for troubleshooting user access and permissions related to Salesforce Contracts.

| Issue | what it means | how to fix it |
| --- | --- | --- |
| The Compare Contracts window keeps loading continuously for a non-admin user. | The non-admin user's custom profile or permission set doesn't have the required access to the Generated Documents object or the Reference Object field. This issue occurs when a custom profile or permission set is used instead of the out-of-the-box standard profile or permission set. | In the non-admin user's profile or permission set, grant **Read** access to the Generated Documents object and **Read** access to the Reference Object field. After assigning this access, retry the Compare Contracts page. If the issue persists, contact Salesforce support. |
| The error "Document was not generated. Retry generating the document or cancel the document check out." appears when a user tries to generate a contract document. | The user has the **Query Non Vetoed Files** app permission enabled. This permission blocks contract document generation. | Remove the **Query Non Vetoed Files** permission from each permission set, permission set group, or profile that grants it to the user. To find these, from Setup open the user's record page, and click **View Summary**. Search for **Query Non Vetoed Files** and use **Access Granted By** drop down to find each permission set, permission set group, or profile that grants it. Disable the **Query Non Vetoed Files** permission and then retry generating the document. See knowledge article [Understanding the "Query Non Vetoed Files" Permission and Salesforce File Access Issues](https://help.salesforce.com/s/articleView?id=004517924&type=1&language=en_US). |

- **[Microsoft 365 Integration Troubleshooting Guide](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_microsoft_365_integration_troubleshooting_guide.htm&release=264.0.0&type=5)**  
    Tips for troubleshooting issues that may occur when you integrate Microsoft 365 with Salesforce Contracts.