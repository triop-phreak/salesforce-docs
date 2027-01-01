---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b9914197e88114b86f43fbaa2cb344ccef41c542ae15037888bc0c10aee01a8
title: Set Up Salesforce to Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/business_network_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.business_network_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e1c71003debf3f02f796c70cf2d8b851e172ae1c1348a108dec181da47d9027
description: To set up Salesforce to Salesforce, you enable and configure it, connect to other Salesforce organizations, and start sharing data.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up Salesforce to Salesforce

To set up Salesforce to Salesforce, you enable and configure it, connect to other Salesforce organizations, and start sharing data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Salesforce to Salesforce is scheduled for retirement as of Spring ’27. See [Salesforce to Salesforce Retirement](https://help.salesforce.com/s/articleView?id=005103355&type=1&language=en_US).

1. **[Enable Salesforce to Salesforce](https://help.salesforce.com/s/articleView?id=sales.business_network_enabling.htm&release=264.0.0&type=5)**  
    From Salesforce to Salesforce Settings in Setup, you can easily enable Salesforce to Salesforce. After enabling Salesforce to Salesforce, you can’t disable it. However, you can control which data you share and with whom you share it.
2. **[Configure Salesforce to Salesforce](https://help.salesforce.com/s/articleView?id=sales.business_network_configure.htm&release=264.0.0&type=5)**  
    After enabling Salesforce to Salesforce, you create and assign a permission set to control which users can manage connections and sharing. You also add the External Sharing related list to page layouts and create communication templates for managing communications with connected organizations.
3. **[Connect with Your Business Partners using Salesforce to Salesforce](https://help.salesforce.com/s/articleView?id=sales.partner_survey_setup.htm&release=264.0.0&type=5)**  
    Using Connection Finder, you can find out which business partners use Salesforce. Then, you can invite them to connect with you to share data using Salesforce to Salesforce. From the Connections tab, you can manage your Salesforce to Salesforce connections and connection templates.
4. **[Publish Objects with Salesforce to Salesforce](https://help.salesforce.com/s/articleView?id=sales.business_network_publish_objects.htm&release=264.0.0&type=5)**  
    To share records with another Salesforce organization using Salesforce to Salesforce, you must first publish the objects that you want to share.
5. **[Publish Fields in Salesforce to Salesforce](https://help.salesforce.com/s/articleView?id=sales.business_network_publish_fields.htm&release=264.0.0&type=5)**  
    Once you publish an object, you can select which individual fields on that object are published. For standard objects that are published, a default set of fields is automatically published.
6. **[Subscribe to Objects with Salesforce to Salesforce](https://help.salesforce.com/s/articleView?id=sales.business_network_subscribe_to_objects.htm&release=264.0.0&type=5)**  
    When you are connected to a business partner using Salesforce to Salesforce, you can subscribe to objects that your business partner has published. When you subscribe to an object, you map it to an object in your organization. Standard objects must map to standard objects in your organization, but you can map custom objects to any custom object. For example, if your business partner has published a custom object named Prospects, you can map that to a custom object named Client.
7. **[Subscribe to Fields in Salesforce to Salesforce](https://help.salesforce.com/s/articleView?id=sales.business_network_subscribe_to_fields.htm&release=264.0.0&type=5)**  
    When you accept an invitation from a business partner to join Salesforce to Salesforce, you can subscribe to fields that your business partner has published and map those fields to your fields. When your business partner updates the fields on a record that you’re sharing, the fields will be updated on the shared record in your organization.
8. **[Automate Updates with Workflow Rules in Salesforce to Salesforce](https://help.salesforce.com/s/articleView?id=sales.business_network_workflows.htm&release=264.0.0&type=5)**  
    You can use workflow rules to automate updates to records and connections in Salesforce to Salesforce. You can use workflows for many processes, including updating values on picklists when a connection edits the field. If your organization is set up to automatically accept records, workflow rules are triggered by any field you subscribed to.

#### See Also

- [Salesforce to Salesforce](https://help.salesforce.com/s/articleView?id=sales.business_network_intro.htm&release=264.0.0&type=5 "Salesforce to Salesforce makes it easy for businesses using Salesforce to share records and get updated data on shared records. For example, you can share lead and opportunity data with partners. Salesforce to Salesforce lets your business partners easily integrate your data with their Salesforce records. You can see all of your sharing activity, manage your entire pipeline, share data across multi-tiered partnerships, and integrate your business processes with updates received from your partners using workflow and assignment rules.")