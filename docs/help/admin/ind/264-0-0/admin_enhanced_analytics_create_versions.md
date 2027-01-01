---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25c7874442f4e355331ca175725bf7bbe1b4a211e058e82aff03c0c04d3a3a86
title: Create Other Versions of App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_enhanced_analytics_create_versions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_enhanced_analytics_create_versions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c23007c0ead532e3a628699463b334fa0e004b5fbff8f6aa00796d4a41fd85f1
description: After the initial instance of Enhanced Analytics for Healthcare app is created, you can create other versions using Analytics Studio so that your team members can use a version that meets their requirements. You can create as many versions as you need.
products:
  - Health
release: "264"
---
# Create Other Versions of App

After the initial instance of Enhanced Analytics for Healthcare app is created, you can create other versions using Analytics Studio so that your team members can use a version that meets their requirements. You can create as many versions as you need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud
                with the Revenue Intelligence for Health or CRM Analytics for Health Cloud add-on
                license.</p>
            </td>

          </tr>
        </tbody>
      </table>

To create other versions of the Enhanced Analytics for Healthcare app:

1. In Analytics Studio, click **Create**.
2. To open the template picker, select **App**, then Create App from Template.
3. Locate the Advanced Analytics for Healthcare tile, select it, and click **Continue**.
4. Review the app preview page, and click **Continue** to open the configuration wizard.
5. If you see an option to either base your app on an existing app or create a new one, select **Create a brand new app** and click **Continue**.
    
    The app runs a compatibility check against your org to ensure Analytics Integration User has access to objects, and ensure roles (Role Hierarchy) are set up. Based on that, a security predicate is applied to Care Management datasets. If it doesn’t, follow the instructions in the error message to add the required data and start the app creation process again.
6. When the org compatibility check succeeds, click **Looks good, next**.
7. Name your app, and click **Create**.

Selecting the UM (Utilization Management) card installs the following dashboards and dataset:

- My Care Requests-UM Nurse dashboard
- My Care Requests-UM Provider dashboard
- My Care Requests-UM Intake Specialist dashboard
- My Care Requests-UM Approval rate dashboard
- Utilization Management dataset

Selecting the CM (Care Management) card installs the following dashboards and datasets:

- Care Plan Management dashboard
- Care Management-Care Plan Statistics dashboard
- Care Management-My Statistics dashboard
- Care Management-Task Completion Trend dashboard
- Care Management dataset
- Task dataset