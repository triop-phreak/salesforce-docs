---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb215a2a5477921e53c40807bdc6ca500b079f681efef9fd7df74aa32827e2bf
title: Use the Portability API to Execute a Data Subject Access Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_API_execute_dsa_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_API_execute_dsa_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8eab5e51788e337a82e5723aad97136fa690e921fd3f5516e9486a5eb0701980
description: Instead of using Privacy Center to run a portability policy, you can collect PII for a data subject access request with the Portability API.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Use the Portability API to Execute a Data Subject Access Request

Instead of using Privacy Center to run a portability policy, you can collect PII for a data subject access request with the Portability API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Privacy Center license.</td></tr></tbody></table>

The Portability API returns a link that you use to download a secure file. Parse or combine the downloaded data with other information that you want to include, then deliver the data to your customer to complete their request.

To make the API call, you need the data subject’s record ID and the relevant portability policy name. Choose an activated policy that includes the object that matches the record ID included in the data subject access request. For example, if the user record ID included in a request is the Contact ID, choose a policy that includes the Contact object.

For detailed instructions, see [_Salesforce Developers_: Portability](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_portability.htm).