---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09abd72cfa10c306b9ec1f3bc5b5c125144060ccfbda882568628d0da9895428
title: Allow Third-Party Access to a Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pkg_subscriber_remote_site_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pkg_subscriber_remote_site_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c4085e01eb3765edcc55790337a87e04d7c0cde618695db8038379ff83951cb
description: If the package you install contains a remote site setting, you must approve access to websites outside of Salesforce. Remote site settings allow the package to transmit data to and from a third-party website.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Allow Third-Party Access to a Package

If the package you install contains a remote site setting, you must approve access to websites outside of Salesforce. Remote site settings allow the package to transmit data to and from a third-party website.

In these scenarios, you’ll be notified after you click **Install** on the package installation page. A popup box displays and lists any website that the package communicates with. You can then choose to grant access, or cancel the package installation.

Before using the package, consider contacting the package developer to understand what data is transmitted and how it's used. If you have an internal security contact, ask the contact to review the package so that you understand its impact before use.