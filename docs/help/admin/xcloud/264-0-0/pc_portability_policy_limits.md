---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27e748ccd3becb06996e595c2b7fa527ac08c078bb3d082576eb3af279fb1523
title: Portability Policy Considerations and Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_portability_policy_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_portability_policy_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c25841b981ee2e66defbbd5ff3ed5947fbea115699e188c0b9890212000979da
description: When handling data subject access requests and creating and using portability policies, there are guidelines and limitations to consider.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Portability Policy Considerations and Limitations

When handling data subject access requests and creating and using portability policies, there are guidelines and limitations to consider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Privacy Center license.</td></tr></tbody></table>

- You can use the Portability API to run a portability policy, but you can’t use it to retrieve information about the policy’s configuration because the objects aren’t available via API.
- You can use the GET method for Portability API to retrieve the link for downloading the file of compiled data, but you can’t use it to retrieve the contents of the file.
- You can add an unlimited number of objects to a portability policy, but a generated file for the coordinating data subject access request can only have up to 1 million records.
- Generated files for a data subject access request don’t include files and attachments, even if the coordinating portability policy includes objects with files and attachments.
- Select fields for every parent and related object in your portability policy. If no field is selected on an included object, the policy doesn’t save.