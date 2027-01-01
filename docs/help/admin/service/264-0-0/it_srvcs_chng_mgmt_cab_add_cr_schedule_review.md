---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e4de4c008bcddfe1440fb290fe3f87216762da4dc956cb125648fb7e22d7dc0
title: Add a Change Request to a CAB and Schedule a Review Meeting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_chng_mgmt_cab_add_cr_schedule_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_chng_mgmt_cab_add_cr_schedule_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e8c30af98e2252e3a30c9317408d9131a31e00fb9785de0043f29f88eb623af
description: Associate a change request with a CAB and assign it to a meeting to initiate the approval process.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Add a Change Request to a CAB and Schedule a Review Meeting

Associate a change request with a CAB and assign it to a meeting to initiate the approval process.

1. Open the change request record.
2. Click **Related**.
3. In CAB Request, click **Add**.
4. In the Request CAB Approvals, select a CAB.
5. Click **Confirm**.
    
    The system creates a CAB request record and associates the change request with the selected CAB definition.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)
    
    Note You can associate a change request with multiple CABs and review the change request multiple times within the same CAB.
6. From the App Launcher, enter and select **Change Advisory Board Definitions**.
7. Open the CAB definition.
8. Click **Related**.
9. In Change Requests Unassigned to Meetings, select the change request.
10. Click **Assign Meeting**.
11. In Assign Meeting, select a meeting.
12. Click **Confirm**.
    
    The change request moves to the selected CAB meeting and is removed from Change Requests Unassigned to Meetings. The system updates the CAB request and initiates the approval workflow, and displays the CAB association in the CAB Request related list on the change request record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)
    
    Note By default, the system assigns approval requests to the CAB manager. If the CAB manager changes, the system reassigns the approval request to the new CAB manager and removes the approval request from the previous CAB manager.