---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d647ac16d1491991a21f693db63b2775a29ea365576a5944b369a231b8996fae
title: Data Cloud One Companion Connections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_companion_connections.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connections.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c3495014c70a9b5804454ecbffaac9daa60e82f3e9ebf5854d977a98b5b33ca
description: With a Data 360 companion connection, you can create a bidirectional connection between a single Data 360 and one or more Salesforce orgs. Companion connections build on the capabilities of standard connections and sync unified data back to the companion Salesforce org. With a companion connection, your Salesforce orgs get a 360 degree view of their customers built with data from all your company's data.
products:
  - Data 360
release: "264"
---
# Data Cloud One Companion Connections

With a Data 360 companion connection, you can create a bidirectional connection between a single Data 360 and one or more Salesforce orgs. Companion connections build on the capabilities of standard connections and sync unified data back to the companion Salesforce org. With a companion connection, your Salesforce orgs get a 360 degree view of their customers built with data from all your company's data.

When you create a Data 360 companion connection, a standard Salesforce CRM org connection is also created. If you already have a standard CRM connection to the org that you're connecting to, the standard connection's name is updated to match the companion connection's name.

- **[Set Up a Data Cloud One Companion Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connection_setup.htm&release=264.0.0&type=5)**  
    Establish a Data Cloud One Companion connection between the Data 360 org and another Salesforce org. You can't create a companion connection to a Salesforce org that's already connected to another Data 360 via a companion connection. You also can't connect a sandbox org to a production org.
- **[Monitor Data 360 Companion Connections](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_monitoring.htm&release=264.0.0&type=5)**  
    Review the status of Data 360's connections, and check which data spaces are shared with each companion org.
- **[Access Data Cloud One from a Companion Org](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_app.htm&release=264.0.0&type=5)**  
    The Data Cloud One app is available in place of the Data 360 app on companion orgs. Use it to access Data 360 features such as profile explorer.
- **[Data Cloud One in Sandbox Environments](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_sandbox.htm&release=264.0.0&type=5)**  
    Test and validate Data Cloud One configurations in isolated sandbox environments before deploying to production. A Data Cloud One sandbox cluster connects a Data Cloud home org sandbox to one or more companion org sandboxes to mirror your production architecture.
- **[Disconnect a Companion Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connection_delete.htm&release=264.0.0&type=5)**  
    Disconnect a companion org from Data 360 to reassign it to a different home org or decommission the connection. Before you can disconnect, you must remove any dependent metadata and unshare all associated data spaces in the companion org.
- **[Convert a Data Cloud Home Org to a Data Cloud One Companion Org](https://help.salesforce.com/s/articleView?id=data.c360_a_prepare_home_org_for_dcone.htm&release=264.0.0&type=5)**  
    To convert a home org into a companion org, first remove all Data Cloud data from your org, then connect it as a companion org to a different Data Cloud instance. You can’t convert an org that has Data Cloud enabled.

#### See Also

- [Document AI](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai.htm&release=264.0.0&type=5 "Document AI in Data 360 uses large language models (LLMs) to extract structured data from unstructured documents such as invoices, resumes, lab reports, and purchase orders.")