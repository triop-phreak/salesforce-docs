---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 273bb280c2d21c7094d83fd7fba9492b6bdf62a578d3605af8b1f438652ffd65
title: UX Studio 20.10 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_w8125298_ux_studio_20_10_release_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_w8125298_ux_studio_20_10_release_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8891fac84038e9c505db4d019e154be082ef816a7f028de67fd7073fe707bd87
description: UX Studio release 20.10.0 is now available for download. This version of UX Studio contains a fix to allows UX Studio to work with OpendJDK8 and a Security enhancement to guard against Man in the Middle exploits.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# UX Studio 20.10 Release

UX Studio release 20.10.0 is now available for download. This version of UX Studio contains a fix to allows UX Studio to work with OpendJDK8 and a Security enhancement to guard against Man in the Middle exploits.

**Why:** OpenJDK8: When starting either the Script or Pipeline debugger, UX Studio would display an error message indicating that it could not create the request because there was not a no-args constructor. This problem has been resolved.

Man in the Middle: When connecting to a Digital Server, UX Studio did not verify the hostname against the certificate's subject. This problem has been resolved to render a message dialog indicating that there is a mismatch between the name of the host and the certificates subject name. 

**How:** UX Studio release 20.10.0 is now available for download. This version of UX Studio contains a fix to allows UX Studio to work with OpendJDK8 and a Security enhancement to guard against Man in the Middle exploits.

Release 20.10.0 is available for installation via the [UX Studio Update site](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/LegacyDeveloperDocumentation.pdf).