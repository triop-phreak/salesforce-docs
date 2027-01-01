---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 985d8c92a516e02959a072758d843c12ed3c6d091bdbec20334fc696e75ac38f
title: Register Assets by Using Product Registration Prebuilt App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_productregistration_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_productregistration_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8df39d99e3dc5b2c2fe6124bee0d2fcaad01f5e26a2b4d03527d5352c35c2fb
description: Sales and service representatives can register assets and assign the assets warranties by using the Product Registration prebuilt app. Use the prebuilt app in the Salesforce mobile app or in the Salesforce desktop site.
products:
  - Manufacturing
release: "264"
---
# Register Assets by Using Product Registration Prebuilt App

Sales and service representatives can register assets and assign the assets warranties by using the Product Registration prebuilt app. Use the prebuilt app in the Salesforce mobile app or in the Salesforce desktop site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121455e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121455e63 ">To use the Product Registration prebuilt app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121455e63 ">
              <ul>
                <li>Warranty Lifecycle Management Psl permission set</li>

                <li>OmniStudio User permission set</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Salesforce mobile app.
2. Tap **Menu**, and then tap **Product Registration**.
3. To select the product, do one of these.
    
    - Search for the product by entering the product code or product name, and select the product.
    - Tap **Scan Barcode**, scan the product barcode, and select the product.
    
    ![The Select Product page on the Product Registration prebuilt app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/productregistration_selectproduct.png)
4. Specify the serial number, date of purchase, and date of installation of the asset.
    
    ![The details of a product in the Product Registration prebuilt app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/productregistration_assetdetails.png)
5. Tap **Next**.
6. To associate the asset with an account, do one of these.
    
    - To associate the asset with an existing account, enter the name of the account.
    - To associate the asset with a new account, tap **New Account**.
    
    ![The Select Account page on the Product Registration prebuilt app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/productregistration_associateaccountcontact.png)
7. To associate the asset with a contact, do one of these.
    
    - To associate the asset with an existing contact, enter the name of the contact.
    - To associate the asset with a new contact, tap **New Contact**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note To be able to associate a contact with the asset, you must associate an account with the asset.
8. Tap **Next**.
9. Review the details of the registered asset, and tap **Next**.
10. Review the standard warranties assigned to the asset, if any.
    
    You can search for a specific standard warranty from the list of standard warranties.
11. Depending on how you want to assign additional warranties, do one of these.
    
    - To assign additional warranties now, select a warranty term from the Additional Warranties table, edit its start date and end date as appropriate, and click **Next**.
    - To assign additional warranties later, tap **Assign Warranties Later**.
    
    You can search for a specific additional warranty from the list of additional warranties.
    
    ![Selected warranties in the Product Registration prebuilt app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/productregistration_additionalwarranties.png)
12. Review the assigned warranties.
    
    ![The Review Warranties page on the Product Registration prebuilt app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/productregistration_registeredwarranties.png)

To register another asset, tap **Register New Asset**.