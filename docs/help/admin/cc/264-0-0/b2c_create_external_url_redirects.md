---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ed02d8fcaaf82cfa667c2e028c247f2755c33ca1cf0efd87de0d2fe1d4a1ec2
title: Create External URL Redirects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_external_url_redirects.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_external_url_redirects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d76cbc650a3daed1a232a1365c88ec331df2a31aa687062d611e7b6e865fede
description: B2C Commerce's site alias configuration doesn't allow for external URL redirects. The solution is to build a custom pipeline that sends the configured hostname to the redirectpermanent template. This extension shows how to build such a custom pipeline.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create External URL Redirects

B2C Commerce's site alias configuration doesn't allow for external URL redirects. The solution is to build a custom pipeline that sends the configured hostname to the `redirectpermanent` template. This extension shows how to build such a custom pipeline.

To specify the main deferred hostname, define an attribute called `HTTPhostname` that Business Manager manages. This specifies at a site level what the main HTTP and HTTPS hostname is.

1. Configure HTTP and HTTPS host name in B2C Commerce.
2. In the Your Shop Here site lookup SEO settings. The default SEO pattern generates links with the host name. However, to restrict the customer to view the preferred host name, specify the host name here. This forces this host name to appear the next time the customer clicks a site link.
3. Create a custom pipeline `RedirectAlias-Start`.
4. Create a Start node.
5. Create an Assign node.
6. Add the following value to the `From 0` property: `http:// + dw.system.Site.current.httpHostName`
7. Create an interaction node with the current/redirect template from the SiteGenesis application. This is a redirect permanent template.
8. Set up the wrong site alias to call `RedirectAlias-Start`.