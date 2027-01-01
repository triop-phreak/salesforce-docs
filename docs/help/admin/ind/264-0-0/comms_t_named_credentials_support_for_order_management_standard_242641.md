---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28c4481d0a2c8f750b8614eaf489b5e6ee907a4ab13f1f19501c6e46cb4490c0
title: Named Credentials Support for Order Management Standard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_named_credentials_support_for_order_management_standard_242641.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_named_credentials_support_for_order_management_standard_242641.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a178e4b3cc1765754d599b6bace3e404be50cc7b8f0058451a38100efb32333
description: Salesforce manages all authentication for callouts that specify a named credential as the callout endpoint. A named credential specifies the URL of a callout endpoint and its required authentication parameters in one definition.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Named Credentials Support for Order Management Standard

Salesforce manages all authentication for callouts that specify a named credential as the callout endpoint. A named credential specifies the URL of a callout endpoint and its required authentication parameters in one definition.

You can also skip remote site settings, which are otherwise required for callouts to external sites, for the site defined in the named credential.

Generally, to configure a callout for an external system, for example,  `https://my_endpoint.example.com/some_path`, you configure `System.URL = 'https://my_endpoint.example.com/'` and `System Interface.Path=some_path'`.

To connect Industries Order Management with Salesforce capabilities, you need to navigate to the corresponding System object and make a change. If you need to apply a named credential, then change System.URL to 'callout:My\_Named\_Credential/' after you configure My\_Named\_Credential according to the Salesforce instructions in [Named Credentials](https://help.salesforce.com/articleview?id=named_credentials_about.htm&amp;type=0).

Named Credentials Support applies to Order Management Standard only.