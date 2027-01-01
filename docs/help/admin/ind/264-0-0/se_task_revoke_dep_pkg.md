---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93d23574b6b37b3d299996633f99fce4b350e95ef58eb39ed8b3bfa8f89e3753
title: Revoke a Deployment Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_task_revoke_dep_pkg.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_task_revoke_dep_pkg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce1be94850cf627289949cbef7bfa7df6ab5b7f61e9cf32d0822137dd9906c41
description: When you no longer need a customization, revoke a deployment package.
products:
  - Consumer Goods
release: "264"
---
# Revoke a Deployment Package

When you no longer need a customization, revoke a deployment package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9009e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9009e68 ">To revoke a deployment package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9009e68 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

You can’t delete a deployment package but you can revoke a deployment package that is in one of these states:

- Initial
- Scheduled
- Published
- Published (partially)

When you revoke a published deployment package that is installed by the app, you can’t revert the changes that are applied to the mobile app. The app automatically downloads the next available deployment package that is published or has reached the published date during the next sync, and applies it during the app launch. When you revoke a published deployment package that was downloaded by the app but not yet installed, the deployment package isn’t installed on the mobile device.

1. From the App Launcher, find and select **Sync Management**.
2. Click **Deployment Packages**.
3. Click the deployment package that you want to revoke.
4. Click **Revoke**.
    
    You can’t reactivate a revoked package.
5. Save your changes.