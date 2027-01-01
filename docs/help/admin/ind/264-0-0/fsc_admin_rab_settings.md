---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27ec3b43a21860275640724144666943c1a53f47d93b810e68ef63a6cd5f53b6
title: Enable Record Association Builder in Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_rab_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rab_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 625765bb5467540df1e5cc3927dc15ab07629069f557edf257ba9d8e2311c178
description: To define and activate criteria to automatically associate new and changed records with the user’s currently assigned branch, enable the Record Association Builder setting.
products:
  - Financial Services
release: "264"
---
# Enable Record Association Builder in Financial Services Cloud

To define and activate criteria to automatically associate new and changed records with the user’s currently assigned branch, enable the Record Association Builder setting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Only enable one of the Record Association Builder or Branch Management **Associate records to branches (Beta)** settings at the same time to avoid conflict. **Associate records to branches (Beta)** will eventually be retired. We recommend using the Record Association Builder since it offers the same record linking capability but provides greater flexibility to define your own association criteria.

To enable Record Association Builder:

1. From Setup, enter association in Quick Find. Under the Financial Services heading, click **Record Association Builder**.
2. To enable Record Association Builder, set the toggle to **On**.
    
    ![The Record Association Builder settings page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/association_engine/fsc_rab_settings.png)