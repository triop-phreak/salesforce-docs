---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cadeb71946e0447628920f79351b4bf9ad5aacce3053f113d3ecff808d53429
title: Run the Interface Implementation Maintenance Job for CME Winter '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_run_the_interface_implementation_maintenance_job_for_cme_winter__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_run_the_interface_implementation_maintenance_job_for_cme_winter__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a2cd8fd252259074827954c9a6bdd65baf105d9cfe878754da2423407e3cd93
description: You must run the Interface Implementation Maintenance job and verify that the Active Implementation Class is TelcoUpdateFrameContract.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Run the Interface Implementation Maintenance Job for CME Winter '22

You must run the Interface Implementation Maintenance job and verify that the Active Implementation Class is TelcoUpdateFrameContract.

1. Using the App Launcher, open **Vlocity CMT Administration**.
2. Click **Maintenance Jobs**.
3. Click **Start** to run the **Interface Implementation Maintenance(Merge)** job. Click **OK**.
4. Using the App Launcher, open **Interface Implementations**.
5. Open **UpdateFrameContractInterface**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)
    
    Tip
    
    Click the **Interface Name** header to alphabetize the list.
6. Verify that the Active Implementation Class is **TelcoUpdateFrameContract**, which was enabled when you ran the maintenance job in Step 3.