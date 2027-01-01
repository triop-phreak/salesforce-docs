---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6ccd1a52733eebedf4c9688a06fde4ac1810579d044070ff01be8299edc6489
title: Activate the Pipeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_pipeline_activate.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_pipeline_activate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53486d50e8cd03bac2b31cfb484f4220e9037f844cd00824c2d96453ba479d4c
description: A pipeline is ready for your team to use after you activate it.
products:
  - Salesforce Platform
release: "264"
---
# Activate the Pipeline

A pipeline is ready for your team to use after you activate it.

Here’s some important information about pipeline activation:

- You and your team can create work items after a pipeline is activated.
- You can’t inactivate a pipeline after changes have been promoted through it.
- You can edit only inactive pipelines. If you haven’t yet promoted changes, you can deactivate it, make the changes, and then reactivate it.
- You can remove pipeline environments only if the pipeline is inactive.

You can activate the pipeline if the status is `Ready to activate`. If there are validation errors with the pipeline, a `Not Ready` warning appears next to the Activate button with a link to see the errors to resolve.

![If you click on the Not Ready warning icon, you see the Validation Errors pop-up, where you can click See Errors to get more information.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/pipeline-activate-errors.png)

The errors appear in context, so you know exactly what to address.

![Example of errors displayed if you click See Errors in the Validation Errors pop-up for pipeline activation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/devops_center_setup/images/pipeline-stage-errors.png)