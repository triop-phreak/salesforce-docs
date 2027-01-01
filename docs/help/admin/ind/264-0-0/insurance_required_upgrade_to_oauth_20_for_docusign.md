---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ca09c67ba5cfa4c0fee76049bed4ad4dff716652e0dfaa4eabca49193ced066
title: Required Upgrade to OAuth 2.0 for DocuSign Integration in Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_required_upgrade_to_oauth_20_for_docusign.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_required_upgrade_to_oauth_20_for_docusign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af3bf07b0139cbaf16fbbd64b74e38ad16abe2f45600fa28857e1c3bd44860ed
description: For Vlocity Document Generation, you must upgrade to OAuth 2.0 to manage DocuSign.
products:
  - Insurance
release: "264"
---
# Required Upgrade to OAuth 2.0 for DocuSign Integration in Insurance

For Vlocity Document Generation, you must upgrade to OAuth 2.0 to manage DocuSign.

## OAuth 2.0 Details

DocuSign has deprecated OAuth 1.0 authentication for the more secure OAuth 2.0. Industries Managed Package License users on Winter '23, released on January 10, 2023 (240.11) or later, must configure authentication provider credentials and add named credentials for DocuSign OAuth 2.0 by March 2024 to allow Document Generation to continue using DocuSign in Insurance, Communications, Media, and Energy and Public Sector managed packages.

Where: This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions.

See Also:

[Configure OAuth 2.0 for DocuSign Integration](https://help.salesforce.com/s/articleview?id=xcloud.os_configure_omniscript_for_docusign_vlocity.htm&type=5)