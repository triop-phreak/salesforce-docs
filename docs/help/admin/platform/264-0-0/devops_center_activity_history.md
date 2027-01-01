---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a308fc3b738b62148da9ccec34a72b47dbe17d666df96fee45d0b79ea5120447
title: Lifecycle Center Events in Activity History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_activity_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_activity_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de51422767e8894585036b35127fb96efdcad21a6ea471939410897568ac6649
description: View a comprehensive timeline of key DevOps events, including commits, promotions, and synchronizations, to audit activity and troubleshoot errors.
products:
  - Salesforce Platform
release: "264"
---
# Lifecycle Center Events in Activity History

View a comprehensive timeline of key DevOps events, including commits, promotions, and synchronizations, to audit activity and troubleshoot errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not Available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

Lifecycle Center records every operation that occurs. The Activity History tab provides a centralized audit trail, giving deployment managers and developers visibility into who performed an action, when it happened, and the outcome.

In the Activity History tab, Lifecycle Center lists activities in a table. To see granular details, such as the users who started the action or specific error messages, click the activity name. If an activity has a status of FAIL, the Error Details section within the activity record provides log information to help you pinpoint and resolve issues like merge conflicts or dependency failures.

![Activity history record with an error status.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_activity_history.png)