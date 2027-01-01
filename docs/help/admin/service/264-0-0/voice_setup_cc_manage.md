---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fd3e46b64313dd8aa826c2118c73be7cd1c371d8b78de3f94b5ece7ee715443
title: Manage Your Contact Center in Amazon Connect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_setup_cc_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_setup_cc_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c06ea9b1f6f4ffc5dba678825d66bab02f953a213c0522af085cc5cd0af77cb2
description: Quickly access the Amazon Connect settings page for your contact center. To log in to Amazon Connect, you need the username and password for your Amazon Connect instance.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Manage Your Contact Center in Amazon Connect

Quickly access the Amazon Connect settings page for your contact center. To log in to Amazon Connect, you need the username and password for your Amazon Connect instance.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67452e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67452e70 ">To view the Amazon Contact Centers page: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67452e70 ">Customize Application AND Manage Call Centers</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67452e70 ">To create and manage a contact center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67452e70 ">Salesforce Voice Contact Center Admin</td>

          </tr>
        </tbody>
      </table>

This feature is available with these telephony models.

  
| Salesforce Voice with Amazon Connect | Salesforce Voice with Partner Telephony from Amazon Connect | Salesforce Voice with Partner Telephony |
| --- | --- | --- |
| ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png) | ![checkmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png) | ![unchecked](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/unchecked_mark.png) |

1. From Setup, enter Amazon Contact Centers in the Quick Find box, then select **Amazon Contact Centers**.
2. In the Contact Centers list view, click **Connect Settings**.
    
    The Amazon Connect settings page opens in a new browser tab. See the [Amazon Connect Administrator Guide](https://docs.aws.amazon.com/connect/latest/adminguide/what-is-amazon-connect.html).

- **[Migrate an Existing Salesforce Contact Center Created from an XML Import](https://help.salesforce.com/s/articleView?id=service.voice_byoa_migrate_xml_contact_center.htm&release=264.0.0&type=5)**  
    If you created your contact center using the XML-import process, migrate your contact center to take advantage of easier maintenance and additional features. Perform the migration to easily update your contact center to future versions–you won’t need to manually update the serverless application anymore. The migration also gives you access to more Salesforce Voice features.
- **[Update Your Contact Center](https://help.salesforce.com/s/articleView?id=service.voice_update_cc.htm&release=264.0.0&type=5)**  
    To access the latest functionality, install an updated version of your Service Cloud Voice contact center. When an update is available, you see a notification when you log in to Salesforce and go to the Amazon Contact Centers page in Setup.
- **[Update the Key Pair for Your Contact Center](https://help.salesforce.com/s/articleView?id=service.voice_update_key_pair.htm&release=264.0.0&type=5)**  
    Voice uses public-private key pairs to authenticate the telephony service request between Amazon Web Services and Salesforce. If a key pair expires, then your contact center can’t connect to the service, and customer calls go unanswered. Update your key pair before it expires.
- **[Manage Contact Center Certificates](https://help.salesforce.com/s/articleView?id=service.voice_manage_certificates.htm&release=264.0.0&type=5)**  
    Salesforce uses certificates to help ensure the security of your Salesforce Voice (formerly Service Cloud Voice) contact center. If your certificate is about to expire, we let you know by email so you can replace it with a new certificate. Salesforce Voice supports certificates with up to 4,096-bit keys.
- **[Roll Back a Lambda Update](https://help.salesforce.com/s/articleView?id=service.voice_pt_roll_back_lambdas.htm&release=264.0.0&type=5)**  
    Roll back Lambda changes made during a contact center upgrade with contact center versioning. Keep your custom Lambda modifications from being overridden during Salesforce Voice Lambda updates.
- **[Delete a Contact Center](https://help.salesforce.com/s/articleView?id=service.voice_delete_contact_center_resell.htm&release=264.0.0&type=5)**  
    You can delete a contact center from your Salesforce org. For example, you can delete the contact center to change the AWS region that’s hosting your Amazon Connect instance or to clean up your Sandbox org. Before you can delete a contact center, you must delete the voice calls associated with the contact center.