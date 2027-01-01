---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b74d0d4ae851c29d23a43e677060a5e4f8b8966856b5c2e95763904c8e7332fa
title: Set Up Backup Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/efn_set_up_backup_models.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.efn_set_up_backup_models.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cef5c4947d4d20c6f0e9153282b37bf3a02e7ae1c595b30fff9dfbf1aef18ea6
description: Activate and configure Einstein for Nonprofits to generate and display predictive insights by using Backup Models.
products:
  - Nonprofit
release: "264"
---
# Set Up Backup Models

Activate and configure Einstein for Nonprofits to generate and display predictive insights by using Backup Models.

Backup Models should be enabled at the same time that you invoke Einstein Prediction Builder (EPB) from the Einstein for Nonprofits app. You can also activate or deactivate Backup Models later. The Backup Model job is a [batchable Apex](https://help.salesforce.com/s/articleview?language=en_us&type=5&id=sf.code_schedule_batch_apex.htm). However, Salesforce recommends that you enable Backup Models during initial activation.

If Backup Models are enabled at the same time as EPB, the results from EPB appear on the Contact cards. If EPB is unable to model the dataset and generate predictions due to insufficient data volumes in the org or an application error, then the results from Backup Models are shown instead. If Backup Models aren’t enabled during initial activation, then a failure by EPB to generate scores results in a lack of data for Contact cards.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-einstein_for_nonprofits-264-0-0-production-enus/a977ea03-f402-4e9d-a248-f37b5563fdea/images/icon_note.png)

Note If a score is generated and then predictions are disabled, the prediction still persists on the Contact card. The likelihood of the insights being stale is high.

## Activate Backup Models for the First Time

To activate Backup Models for the first time:

1. From App Launcher, open the **Einstein for Nonprofits** app.
2. Click the **Get Started** tab.
3. Click the **Einstein Platform** or **Backup Model** tile.
4. Select **Default Backup Model Schedule**.

The Backup Model job is controlled by the APEX scheduler and runs on the default schedule.

## Subsequent Configuration of Backup Models

You can activate or deactivate one or more Backup Models. Deactivating all Backup Models prevents the scheduled Backup Model job from running.

To activate or deactivate Backup Models after the first time:

1. Launch the **Einstein for Nonprofits** app from the App Launcher.
2. Click the **Get Started** tab.
3. Click the **Backup Model** tile.
4. To activate or deactivate the generation of predictions, on the Backup Models Status page, click **Edit**, and then select or deselect the checkboxes.
5. Click **Save**.

You can modify the default schedule for Backup Models from **Setup**.

## Display Backup Model Predictions

Backup Models provide you with predictive metrics while the data in your org grows to meet thresholds that allow EPB to successfully generate its own metrics.

You can view predictive insight percent probability scores on each constituent’s Contact card. Modify the page layout for the Contact object to display these scores by using Custom Lightning Web Components.