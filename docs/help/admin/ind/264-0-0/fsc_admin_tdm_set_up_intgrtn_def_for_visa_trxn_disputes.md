---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97339d3e90c300dfd690cebb90b933c005b07142f5f145ec3e0b6547162287a6
title: Set Up Integration Definitions for Visa Transaction Disputes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_tdm_set_up_intgrtn_def_for_visa_trxn_disputes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_set_up_intgrtn_def_for_visa_trxn_disputes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 666b2f00fb67beb5f7044ca9d450505e560c73576cb4ce5f6bdb88bfb60bffe7
description: Automate the exchange of dispute data across the full dispute lifecycle by establishing a connection between Salesforce and Visa Resolve Online (VROL). Use the VisaDisputeManagement template to create integration definitions that map the specific API operations required for transaction inquiries, dispute submissions, arbitration, and appeals.
products:
  - Financial Services
release: "264"
---
# Set Up Integration Definitions for Visa Transaction Disputes

Automate the exchange of dispute data across the full dispute lifecycle by establishing a connection between Salesforce and Visa Resolve Online (VROL). Use the VisaDisputeManagement template to create integration definitions that map the specific API operations required for transaction inquiries, dispute submissions, arbitration, and appeals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d111320e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111320e71 ">To create integration definitions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111320e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Click **New**.
3. Select **Use a Template**, and then click **Next**.
4. Select **VisaDisputeManagement** as the provider name.
5. Select a provider operation name.
    
    For the complete list of provider operations required for each dispute stage, see [Visa Integration Definitions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdb_integ_def_visa_trxn_disputes.htm&release=264.0.0&type=5 "Review the provider operation names required to create integration definitions for each stage of the Visa dispute lifecycle.").
6. Enter a name and developer name for the integration definition.
    
    We recommend that you use the exact provider operation name as the integration definition name.
7. Click **Next**, and then click **Save**.
8. Repeat these steps for each provider operation required for your configuration.