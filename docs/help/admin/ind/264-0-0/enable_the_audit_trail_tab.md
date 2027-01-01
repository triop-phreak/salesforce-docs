---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f01f7f4d70f9a9776066bdda8be78bed3a3b1f620f5b8a50935b00eb9621be74
title: Enable the Audit Trail Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/enable_the_audit_trail_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.enable_the_audit_trail_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d926d57ea873f37602649b74a5df4a85d173f37c685b75381fac893f19bf6153
description: Make the Audit Trail tab available for System Administrators so that they can access Audit Trail.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enable the Audit Trail Tab

Make the Audit Trail tab available for System Administrators so that they can access Audit Trail.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter **Profiles**, and then select Profiles.
2. Click **Edit** next to the System Administrator profile.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)
    
    Note Audit Trail is available only to users with the System Administrator profile.
3. In the Tab Settings section, select **Default On** from the Audit Trail dropdown list.
4. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)
    
    Note Data is logged in Audit Trail even if the Audit Trail tab isn’t enabled.