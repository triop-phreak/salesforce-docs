---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a545e6c1761091c1388850dd22199a7093535112f51783d2463c79dd5e0d9789
title: Set Up Open CTI for Crisis Support Center Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_crisis_center_set_up_open_cti.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_crisis_center_set_up_open_cti.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4991d42ee98119e304dc2aa3983a5d4f8e635c72cb718f630b0e056852b73cab
description: Integrate the Crisis Support Center Management app with Open Computer Telephony Integration (CTI) so that crisis center counselors can receive calls directly in Salesforce.
products:
  - Health
release: "264"
---
# Set Up Open CTI for Crisis Support Center Management

Integrate the Crisis Support Center Management app with Open Computer Telephony Integration (CTI) so that crisis center counselors can receive calls directly in Salesforce.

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

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important Open CTI is in maintenance mode and is scheduled for retirement on February 28, 2028. No new features or enhancements are being added to Open CTI. Effective immediately, Open CTI is deprecated and unavailable for newly created Service Cloud orgs.

To ensure long-term compatibility and access to the latest innovations, we recommend migrating to Salesforce Voice. Salesforce Voice offers many of the Open CTI features that you love and more. Unlike Open CTI, Salesforce Voice is natively integrated with Omni-Channel and Command Center for Service, providing a seamless experience for contact center reps and supervisors across all digital channels. For more information, see this [Knowledge Article](https://help.salesforce.com/s/articleView?id=005306437&type=1&language=en_US) and [migration learning map](https://help.salesforce.com/s/articleView?id=service.cti_migrate_map.htm&language=en_US).

Open CTI is a JavaScript API that displays CTI functionality in a browser, so there’s no need to install CTI adapters.

Here’s how the integration works:

- When a client calls the crisis center, the telephony system collects the client’s data such as account number.
- To retrieve client records, the CTI adapter passes this collected data to Salesforce via web services.
- The results of the search are sent to the CTI adapters.
- The CTI adapter sends HTTP requests via Salesforce Open CTI to update the softphone status.

- **[Configure Open CTI for Crisis Support Center Management](https://help.salesforce.com/s/articleView?id=ind.admin_crisis_center_configure_open_cti.htm&release=264.0.0&type=5)**  
    Import a definition file, add directory numbers, and customize the softphone layout for your Open CTI.
- **[Add the CTI Softphone to Crisis Support Center Management](https://help.salesforce.com/s/articleView?id=ind.admin_crisis_center_add_the_open_cti_to_crisis_center_app.htm&release=264.0.0&type=5)**  
    Make the CTI Softphone easily accessible to users by adding it to the Crisis Support Center Management app.