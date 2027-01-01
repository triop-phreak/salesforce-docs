---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 233f465431bb7458c242a133bd6d1a480d1a95f661f7eca116b92e33db557659
title: Record Locking and Recalculation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_lock_recalculate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_lock_recalculate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 140e68c0b25afd300edecff3475c8d47815bb2ea6e0ce4a59fbe0c632bbda2f3
description: Record locking and recalculating helps manage your emissions accounting process.
products:
  - Net Zero
release: "264"
---
# Record Locking and Recalculation

Record locking and recalculating helps manage your emissions accounting process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note Only the user who created the record can lock, unlock, or recalculate the record. To enable a user to view or modify records created by other users, your Salesforce administrator must enable the Modify All Records access for the user on the required objects. For more information about setting permissions, see [Troubleshoot Object and Record Access Issues](https://help.salesforce.com/articleView?id=admin_insufficient_privileges_map.htm&language=en_US).

- **[Lock Records](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_lock_record.htm&release=264.0.0&type=5)**  
    Lock footprint records to ensure appropriate governance of your sustainability data. Locking footprint records ensures that no data changes are made to the footprint or underlying energy use records, generated waste, or the procurement data entry records after the footprint is completed and finalized. Lock records that you don’t want to be recalculated manually or by a system process. When you lock a footprint record, all energy use or generated waste records associated with that footprint are locked.
- **[Recalculate Records](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_recalculate_record.htm&release=264.0.0&type=5)**  
    Recalculate your footprint records whenever you update your data.