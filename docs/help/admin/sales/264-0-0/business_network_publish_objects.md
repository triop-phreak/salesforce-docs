---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afc183d807663a61357273875d6ecc7a22c0fd865d9ab73ce959211191fee4c1
title: Publish Objects with Salesforce to Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/business_network_publish_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.business_network_publish_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9eedefb076d9d2b72f77c5607b8548edee88d349ef325f0742fb20416fc63211
description: To share records with another Salesforce organization using Salesforce to Salesforce, you must first publish the objects that you want to share.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Publish Objects with Salesforce to Salesforce

To share records with another Salesforce organization using Salesforce to Salesforce, you must first publish the objects that you want to share.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88110e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88110e81 ">To publish objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88110e81 ">Manage Connections</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Salesforce to Salesforce is scheduled for retirement as of Spring ’27. See [Salesforce to Salesforce Retirement](https://help.salesforce.com/s/articleView?id=005103355&type=1&language=en_US).

1. Click the **Connections** tab.
2. Select a connection. You select published objects by connection.
3. In the Published Objects related list, click **Publish/Unpublish**.
4. Select the objects to publish.
    
    All custom objects in your organization appear in the list of objects, however, Salesforce to Salesforce only supports deployed custom objects. You can’t publish objects that you don’t have permission to edit. You can only publish certain objects.
    
    - Account
    - Attachment (unencrypted)
    - Case
    - Case Comment
    - Contact
    - Lead
    - Opportunity
    - Opportunity Product
    - Product
    - Task
    - Custom Object
5. Click **Save**.

When you update the published objects for a connection, Salesforce sends an email notification to the connected organization. You can customize this email by editing the Update Connection communication template.

Your business partner is automatically unsubscribed to objects when you stop publishing an object and when you delete a custom object to which your business partner is subscribed.

If you publish the case comment object, all public case comments will be shared with your connections. To avoid sharing a comment on a specific case, select **Make Private**.

Only unencrypted files are supported.

#### See Also

- [Publish Fields in Salesforce to Salesforce](https://help.salesforce.com/s/articleView?id=sales.business_network_publish_fields.htm&release=264.0.0&type=5 "Once you publish an object, you can select which individual fields on that object are published. For standard objects that are published, a default set of fields is automatically published.")