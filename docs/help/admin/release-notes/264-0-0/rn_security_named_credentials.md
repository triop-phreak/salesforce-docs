---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e78dc467a0cb982ab4e39316613a823bc066a83597f4c43ec146936fa52394a9
title: Named Credentials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_named_credentials.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_named_credentials.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef1524db80e9ebcf94e57f7d73613372313ea68744e288f4ffabd9cc08a3d5f7
description: Named credentials now support custom CA certificates.
products:
  - Cross Cloud
release: "264"
---
# Named Credentials

Named credentials now support custom CA certificates.

- **[Expand Integrations with Named Credentials Support for Custom CA Certificates](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_named_credentials_custom_certs.htm&release=264.0.0&type=5)**  
    Named credentials can now establish secure connections to servers whose certificates are signed by a private or internal CA (certificate authority). Previously, named credential callouts failed if the server certificate didn’t chain to a Salesforce-trusted root authority. Enterprises that manage their own certificate infrastructure can now use named credentials with those certificates.