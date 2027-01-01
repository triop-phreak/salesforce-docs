---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73306fe1938bc4a9fb5564c6ca8f73d799ddbcb0e65bb0c7fe6c5376de803325
title: Enable Live Apps in a Quip VPC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_vpc_live_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_vpc_live_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 890cc2bd29a7ea607d81dfdb0fb1bdb63dbcb5e94d3d536209edf6bcdd760167
description: Give your new VPC users access to first-party live apps in a document, like the Salesforce List, Salesforce Record, or CRM Analytics live app.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Enable Live Apps in a Quip VPC

Give your new VPC users access to first-party live apps in a document, like the Salesforce List, Salesforce Record, or CRM Analytics live app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

Only new VPC admins with access to <customervpcname>.tools can enable live apps in a VPC. To set up live apps as an existing VPC customer, contact Quip Support.

1. Go to <customervpcname>.tools/element-configs-vpc and log in using your admin credentials.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/images/icon_note.png)
    
    Note To get the name of your VPC, contact Quip Support.
2. Under Elements to push, choose the first-party live apps you want to enable for your VPC allowlist.
3. Under Clusters to push to, select the VPC allowlist you want to have live app access.
4. Click **Push to Cluster(s)**.

Users on your VPC allowlist can now add live Salesforce records, list views, and CRM Analytics dashboards to their documents with a simple @mention.