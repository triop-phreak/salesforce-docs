---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33353ec664b9d68829a8c21137959d08a19b5626f3bbfeb2f08f9cb2acf3e8cb
title: Run the Interface Implementation Maintenance Job for CME Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_run_the_interface_implementation_maintenance_job_for_cme_spring__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_run_the_interface_implementation_maintenance_job_for_cme_spring__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f8d1ac11105e3075937b4b4ab87a5186cfc318a6d654dc94df1badf2524a907
description: You must run the Interface Implementation Maintenance job and verify that the Active Implementation Class is TelcoUpdateFrameContract.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Run the Interface Implementation Maintenance Job for CME Spring '22

You must run the Interface Implementation Maintenance job and verify that the Active Implementation Class is **TelcoUpdateFrameContract**.

1. Using the App Launcher, open **Vlocity CMT Administration**.
2. Click **Maintenance Jobs**.
3. Click **Start** to run the **Interface Implementation Maintenance(Merge)** job. Click **OK**.
4. Using the App Launcher, open **Interface Implementations**.
5. ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)
    
    Tip Click the Interface Name header to alphabetize the list.
    
    Open **UpdateFrameContractInterface**.
6. Verify that the Active Implementation Class is **TelcoUpdateFrameContract**, which was enabled when you ran the maintenance job in Step 3.