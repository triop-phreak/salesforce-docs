---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8aa90714e5367ab4e108f50904c12f00ce8e95f298bf0419ed540a625e8c407c
title: "Step 7: Create New (Downstream) Apps from the Template"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_wave_templates/guides/task/bi-templatesdev-create-downstream-apps-steps.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-create-downstream-apps-steps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 284f2faafad1972279a905de95c34cc5a8be2337614f356ddaeb869e2b38a86d
products:
  - CRM Analytics
---

# Step 7: Create New (Downstream) Apps from the Template

Users can now create apps using your template as follows:

1.  Create a Standard App


    1.  In CRM Analytics Studio, select **Create--\>App**.

    2.  Select the template you shared in the template picker.

    3.  Follow the configuration wizard!

        If there were changes made to the template since the downstream app's last use, the user receives a prompt to upgrade the app anytime they open the app. It's important to accept this prompt to keep their downstream apps on the upgrade path and in sync with the source app and the template.

2.  Create an Embedded App


    1.  Install your managed package in a customer org.

    2.  Verify the embedded app installed in the customer org using the Auto-Installed Apps setup page. Reference details in the [Monitor, Update, and Delete Auto-Installed Apps](https://help.salesforce.com/articleView?id=bi_auto_install_overview.htm&type=5) help.

    3.  To give users access to the embedded apps dashboard(s), use the Lightning App Builder and CRM Analytics Dashboard component to embed the dashboards(s) inside Salesforce. For details, see [Embed CRM Analytics Dashboards in Lightning Pages](https://help.salesforce.com/articleView?id=bi_embed_lightning.htm&type=5).
