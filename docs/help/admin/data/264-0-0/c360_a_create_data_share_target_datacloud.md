---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb01d7dfce51478f7fd16afff3ae3c61312cbb97055aecdbe0def8aaa6d9d152
title: Create Data Share Target to Connect with a Data 360 Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_data_share_target_datacloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_share_target_datacloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f39ef7f16b2fcf11d1fe98890f2e1ea8be206ba75117b8fc5ab1ad158d63501f
description: Create a data share target in Data 360 to establish connectivity with another Data 360 org.
products:
  - Data 360
release: "264"
---
# Create Data Share Target to Connect with a Data 360 Org

Create a data share target in Data 360 to establish connectivity with another Data 360 org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

1. In Data Cloud, on the Data Shares Target tab, click **New**.
2. For the connection type, select **Salesforce Data Cloud**, and click **Next**.
3. Enter these details.
    - Data Share Target Name - The display name of the data share target. There’s no character limit.
    - API Name - This field is auto-populated to match the target name, but you can use a different name.
    - Target Org’s My Domain URL - Enter the My Domain URL of the target org. Find the URL in Company Settings -> My Domain in the Setup of target org. For example, https://mycompany.my.salesforce.com or https://mycompany.my.site.com
    - Target Org ID - Enter the target organization ID.
4. Copy and share the Org ID, Offcore Tenant ID, and My Domain URL with your target org admin so they allow you to share data with their org.
5. Click **Save**.
    
    A notification is sent to the target Data 360 org to accept the request. If you don’t see a notification, go to the Data Share target in the source org and click **Resend Invite**.