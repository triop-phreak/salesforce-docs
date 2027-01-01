---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c9dc953f907f61b6a712e01ab375c1c1ffb101a98c9f1fa5be5204de847379d
title: Set Field-Level Security to Enable Creation of the Analytics for Communications - Consumer App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_comms_cons_set_fl_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_comms_cons_set_fl_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55adf62fd222cbae6e9772176505904ace279f8287abc6470c4b9a9817bbe93b
description: Before you create the Analytics for Communications - Consumer app, make sure that the Analytics Cloud Integration User profile has access to all fields in the app.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Set Field-Level Security to Enable Creation of the Analytics for Communications - Consumer App

Before you create the Analytics for Communications - Consumer app, make sure that the Analytics Cloud Integration User profile has access to all fields in the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong> edition and for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions.</td></tr></tbody></table>

To successfully run a dataflow, users need field-level security permissions. To set [Salesforce field-level security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US) to enable your Analytics Integration users to see all fields used in the app, take these steps.

1. In Setup, go to **Object Manager**.
2. In the Quick Find box, enter the name of the object whose field-level security you want to edit.
3. Select the object, then select **Fields & Relationships**.
4. Select the field that you want to edit, then select **Set Field-Level Security**.
5. For the Analytics Cloud Integration User profile, select **Visible**, and click **Save**.
6. Repeat Steps 5 and 6 for the fields that you want to use.
7. Refresh your browser cache.