---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db8cbed820d08335276b8e2591d6eb4e6623831890309d5208cc5610ea92eb48
title: Check Prerequisites for the Enhanced Analytics for Healthcare App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_crma_enhanced_healthcare_app_prereq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_crma_enhanced_healthcare_app_prereq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 239ee507fdb15a7e01a816900c5f2e93ce9a4cc3f100f03504b2b02f35683656
description: Before you can install and set up the Enhanced Analytics for Healthcare app, verify prerequisites such as assigning permissions and licenses.
products:
  - Health
release: "264"
---
# Check Prerequisites for the Enhanced Analytics for Healthcare App

Before you can install and set up the Enhanced Analytics for Healthcare app, verify prerequisites such as assigning permissions and licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

- Ensure you have the Healthcare Analytics Admin or the Health Intelligence Admin permission sets.
- Ensure your org is provisioned with the Health Cloud or Health Cloud for Life Sciences permission set license.
- Enable CRM Analytics.
- For the Utilization Management category, ensure you have a record type created for these objects: Case, Care Request, Care Request Extension, Care Request Item, Care Request Reviewer, and Care Request Drug.
- For the Care Management category, ensure you have a record type created for the Task object.

#### See Also

- [_Salesforce Help_: Enable CRM Analytics](https://help.salesforce.com/s/articleView?id=ind.hc_admin_enable_crm_analytics.htm&release=264.0.0&type=5 "To get started configuring or creating Analytics apps, first enable CRM Analytics.")