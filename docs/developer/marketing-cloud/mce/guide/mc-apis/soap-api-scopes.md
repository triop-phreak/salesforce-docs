---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a4c75153fcb5b122a718cc5b8aa9a7562a8be4d30e2a9df945050e3d97714fc
title: Scopes Required for SOAP API Calls
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/soap-api-scopes.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap-api-scopes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b36832c607d6c6c3a191f4ab3957064b075b4717c350db8e7e34b714225b990
products:
  - Marketing Cloud Engagement
---
# Scopes Required for SOAP API Calls

When you [request an authorization token](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/authenticate-soap-api.md), the token is scoped to the permissions in the installed package associated with the customer key. Make sure that the package includes the permission scopes that your calls require.

The scopes that a call requires depend on the object type and the method. Some calls also need scopes based on the action or the request properties.

- [Scopes by Object Type in SOAP API](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap-api-scopes-object-type.md): Scopes for the Create, Update, Delete, and Retrieve methods on each object type
- [Scopes for DataFolder Objects in SOAP API](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap-api-scopes-datafolder.md): Scopes required to create, update, or delete a folder, by folder content type
- [Scopes for Perform Actions in SOAP API](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap-api-scopes-perform.md): Scopes for Perform actions on each object type
