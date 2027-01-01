---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcfa291ec52ab9c4640778f33dc3a000b9ea028f0595617e3bee549730498636
title: Customize Entitlements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/entitlements_customize.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.entitlements_customize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7ac40e818d4e237e70efd7100f5263b4a6fcfe2e59f14bcbcacdfa9fb81400d
description: Customize entitlement fields and page layouts based on your business needs and how your support reps work.
products:
  - Service Cloud
release: "264"
---
# Customize Entitlements

Customize entitlement fields and page layouts based on your business needs and how your support reps work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d185218e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d185218e60 ">To edit page layouts and set field history tracking:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d185218e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. **Customize entitlements fields.**
    
    This customization lets you control what information users add to entitlements.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)
    
    Tip Create custom entitlement fields that are specific to your industry or your support processes. For example:
    
    - Customize the values for the Type field to match the types of entitlements your team provides or sells, like online support or online training.
    - If your business charges for entitlement renewals, create a currency field on entitlements named Cost to Renew.
2. **Customize entitlement page layouts.**
    
    This customization lets you specify which fields and related lists users see on entitlements. Consider making the following customizations:
    
    - Add the Status Icon field so users can easily see whether the entitlement is active, expired, or inactive.
    - Add the Cases, Contacts, and Work Orders related lists so users can:
        - View cases, contacts, and work orders associated with entitlements
        - Create cases or work orders automatically associated with the correct entitlements
        - Add contacts to entitlements
    - Add the Work Orders Per Entitlement and Remaining Work Orders fields so users can track how many work orders were agreed to and how many are still available.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note In Lightning Experience, the Entitlement Templates related list isn’t available on product page layouts.
3. **Set field history tracking on entitlements.**
    
    This customization lets you see when field values were changed. Changes are listed in the Entitlement History related list on entitlements. From the object management settings for entitlements, go to the fields section and click **Set History Tracking**.
4. **Customize other objects’ page layouts.**
    
    - Add the Entitlement Name lookup field to case and work order page layouts. This field lets users add entitlements to cases or work orders.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)
        
        Important To let a user create cases from entitlements or change a case’s assigned entitlement, make the Entitlement Name field on cases editable for their profile.
    - Add the Entitlements related list to other objects’ page layouts:
        
         
        | Add the Entitlements related list to this object’s page layouts... | So users can view and create entitlements when... |
        | --- | --- |
        | Accounts | Any contact on the account is eligible for support |
        | Contacts | Specific contacts are eligible for support |
        | Assets | Specific assets (purchased products) are eligible for support |
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
        
        Note In Lightning Experience, the Entitlements related list isn’t available on Contacts.
5. **Make the Entitlements tab visible in Salesforce and any custom apps.**
    
    The Entitlements tab is where users create and edit entitlements. Add the tab to an app or instruct your users to add it to an existing tab set in Salesforce. To see the Entitlements tab, users need the “Read” permission on entitlements.