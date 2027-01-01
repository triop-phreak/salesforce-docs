---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9af141e49cce59b3c67c497f0f87477b754e7d34b3c0cf92345a4e6525b67de4
title: Configure Einstein for Nonprofits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/efn_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.efn_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46625be02b53036604d7f631bca0470a863dd1b99a7e6d7c75978c828a0dc896
description: Configure model training and page layout to use Einstein for Nonprofits.
products:
  - Nonprofit
release: "264"
---
# Configure Einstein for Nonprofits

Configure model training and page layout to use Einstein for Nonprofits.

## Enable Model Training

Begin here to train your model:

1. Click **Setup** and search for APEX jobs.
    
    - TGT\_RecurringDonor\_BATCH
    - TGT\_RecurringDonorFinish\_BATCH
    - TGT\_TopDonor\_BATCH
    - TGT\_TopDonorFinish\_BATCH
2. Check the jobs to make sure they are in **Completed** status prior to configuring Backup Models or Einstein Prediction Builder.

These jobs are queued and might take some time to complete depending on other processes that are running in your org at that time.

## Add Lightning Web Components to Contact Page Layout

Add the Giving History and Predictive Metrics tiles to the Contact card page layout by using Lightning Web Components (LWC).

To add LWCs to a Contact page:

1. Click **Setup** gear icon from a Contact card, and then click **Edit Page**. The Lightning App Builder opens.
2. Scroll down to **Custom-Managed** under **Components** in the left navigation bar.
3. Drag either the **Giving History** or **Predictive Metrics** custom LWCs to the appropriate part of the Contact page, preferably the column on the right.
4. Click **Save**.
5. Click **Activate** on the **Page Saved** modal.
6. On the **Activation: Contact Record** page, select **Assign as Org Default**.
7. Select a form factor for your org default page.
8. Click **Save**.