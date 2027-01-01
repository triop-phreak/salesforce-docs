---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae59a0d1f92c302628056aa7125c5e6c505b7c006c096f8240824ca2ca4cc08e
title: Make AssetsAvailable for Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_asset_service_resource.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_asset_service_resource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5dda13606f573b4d74098589fbce3616b5dba48fca1e677755e15c143ec68f27
description: Add your assets as service resources to make them available for scheduling.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Make AssetsAvailable for Scheduling

Add your assets as service resources to make them available for scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Salesforce Scheduler is available for an extra cost in Lightning Experience.</p>
              <p style="margin-bottom:0;">Asset Scheduling is available for an extra cost in Lightning Experience.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td>

          </tr>
        </tbody>
      </table>

1. On the Service Resources tab, click **New**.
2. In the Resource Type picklist, select **Asset**.
3. In the Asset lookup field, select an asset.
4. Select **Active**.
5. Save your changes.
6. Set up skill assignments and service territory memberships for the asset.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Before you can delete an asset, deactivate the service resource associated with it.

#### See Also

- [Assign Skills to Service Resources in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_assign_skills.htm&release=264.0.0&type=5 "Assign skills to service resources to indicate their areas of expertise. Service resources are assigned appointments based on their skills.")
- [Assign Service Resources to Service Territories in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_assign_resources_st.htm&release=264.0.0&type=5 "Assign service resources to service territories to ensure that appointment attendees are associated with the correct locations. Service resources assigned to a service territory are referred to as service territory members.")