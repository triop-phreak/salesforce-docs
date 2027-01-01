---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a77162b1d03a59abee7e863deef7bc021b3e4c5284419f8f864ea5b89a6f3066
title: Run the Interface Implementation Maintenance Job for CME Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_run_the_interface_implementation_maintenance_job_for_cme_spring__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_run_the_interface_implementation_maintenance_job_for_cme_spring__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7600fdc1828343452269d284ded3567f8d0fc01e16bf63fe553ead4cebbb248
description: You must run the Interface Implementation Maintenance job and verify that the Active Implementation Class is TelcoUpdateFrameContract.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Run the Interface Implementation Maintenance Job for CME Spring '22

You must run the Interface Implementation Maintenance job and verify that the Active Implementation Class is **TelcoUpdateFrameContract**.

1. Using the App Launcher, open **Vlocity CMT Administration**.
2. Click **Maintenance Jobs**.
3. Click **Start** to run the **Interface Implementation Maintenance(Merge)** job. Click **OK**.
4. Using the App Launcher, open **Interface Implementations**.
5. ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_tip.png)
    
    Tip Click the Interface Name header to alphabetize the list.
    
    Open **UpdateFrameContractInterface**.
6. Verify that the Active Implementation Class is **TelcoUpdateFrameContract**, which was enabled when you ran the maintenance job in Step 3.