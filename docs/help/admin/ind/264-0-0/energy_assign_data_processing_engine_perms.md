---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f38cdd35cefeb8016815a73b26d704813810dca793dfbaeff0dfe235e6cf0d41
title: Assign Data Processing Engine Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_assign_data_processing_engine_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_assign_data_processing_engine_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41b7f21f0e847ebc98b3b46485e3e9f27d7c85c200d8caa53610767964996e7e
description: Before you deploy Data Processing Engine components, you must assign permission sets to the Analytics Integration User. Clean Energy Programs Management Console uses Data Processing Engine to aggregate or calculate tracking matrices.
products:
  - Energy and Utilities
release: "264"
---
# Assign Data Processing Engine Permissions

Before you deploy Data Processing Engine components, you must assign permission sets to the Analytics Integration User. Clean Energy Programs Management Console uses Data Processing Engine to aggregate or calculate tracking matrices.

1. From Setup, In the Quick Find box, enter User, and then select **Users**.
2. Select the user that has the **Analytics Cloud Integration User** profile.
3. Assign the PSLs to the user.
    1. In Permission Set License Assignments, click **Edit Assignments**.
    2. Add these permission set licenses from Available Permission Sets to Enabled Permission Sets:
        
        - Energy & Utilities Cloud Program
        - Outcome Management
        - Program and Benefit Management
    3. Save your changes.
        
        ![Permission Set Assignments for Data Processing Engine](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/energy_pcm_psandpslsfordpe.png)
4. Assign the Clean Energy Program Analytics Integration User permission set.
    1. In Permission Set Assignments, click **Edit Assignments**.
    2. Add the **Clean Energy Program Analytics Integration User** permission set from Available Permission Sets to Enabled Permission Sets.
    3. Save your changes.
5. Enable Data Processing Engine (DPE).
    
    To know more, see [Data Processing Engine](https://help.salesforce.com/s/articleView?id=sf.concept_data_processing_engine.htm&language=en_US).
    
    1. From Setup, In the Quick Find box, enter Data Pipelines, and then select **Get Started**.
    2. To find Data Pipelines in Setup, the Data Pipelines Base User permission set must be assigned to you. Enable **Data Pipelines**.