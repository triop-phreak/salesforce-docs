---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27656edb2a67aa176f29fefbb88e88545fe7088317ebe84cdb912e85dbeede64
title: Create an Experience Cloud Site for Customer Community Plus Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_an_experience_cloud_site_for_customer_community_plus_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_an_experience_cloud_site_for_customer_community_plus_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a9307fc761265c0250a232c86d84a11d9a9eebc5999a8d79285f28dae61ed4e
description: Create an Experience Cloud site so that external users can view contract documents, check e-signature status, and access signed contracts.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create an Experience Cloud Site for Customer Community Plus Users

Create an Experience Cloud site so that external users can view contract documents, check e-signature status, and access signed contracts.

Set up the customer community plus user in Salesforce Contracts.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74647e57">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74647e59">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d74647e57 ">To view a contract document:</td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d74647e59 ">
              <p style="margin-bottom:0;">Contract Management CC Plus Digital Experience
                User</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and select **All Sites**.
2. Click **New**.
3. Choose one of these supported templates.
    - Customer Account Portal
    - Customer Service
    - Build Your Own (Aura)
4. Click **Get Started**.
5. Enter a name for the Experience Cloud site.
6. In URL, enter the name of your site.
    
    This name is appended to the domain that you created when you ​[enabled digital experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&type=5&language=en_US)​ for this org. For example, if your domain name is UniversalTelco.my.site.com and you're creating a customer community, you can enter customers to create the unique URL UniversalTelco.my.site.com/customers.
7. Click **Create**.
    
    The site is created in the Preview status. Now you can build and customize or manage your site.
8. Click **Builder**.
9. If you selected the Customer Account Portal or Customer Service template:
    1. Click **Edit Default Navigation**.
    2. Click **Add Menu Item**.
    3. In the Menu Item section, enter a name. For example, Contract Detail View.
    4. Select **Salesforce Object** as the type, and then select **Contract** as the object type.
    5. Select **Default** as the default list view.
    6. Select **Publicly available**.
    7. Save your changes.
10. If you selected the Build Your Own (Aura) template:
    1. Click **Home**, and then click **New Page**.
    2. Select **Standard Page**.
    3. Select **Contract Detail View**, and then click **Next**.
    4. Enter a name. For example, Contract Detail View.
        
        Leave the API Name field blank.
    5. Click **Create**.
11. Click **Publish**, and then click **Publish**.
12. Click **Got It**.
13. To see the published site, click **Preview**.
14. To view the contracts visible for a customer community user, click **Contracts**, and change the list view to All Contracts.

**See Also**

[Set Up Salesforce Contracts Customer Community Plus User](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_setup_cc_plus_user.htm&release=264.0.0&type=5 "Tasks to set up the customer community plus user in Salesforce Contracts.")

[Customize the Theme of Your Experience Builder Site](https://help.salesforce.com/s/articleView?id=experience.community_builder_theme_customize.htm&type=5&language=en_US)

[Initiate Non-Private External Review](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_initiate_online_external_review.htm&release=264.0.0&type=5 "Contract authors can initiate an online non-private external review process from the Microsoft 365 add-in. In non-private reviews, the contract author can view all changes and comments made by external reviewers during the review process and can accept or reject them.")

[Actions Available for Customer Community Plus Users in Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.actions_available_for_customer_community_plus_users.htm&release=264.0.0&type=5 "Users with the CLM Digital Experience Partner or CLM Runtime User permission set can share contract documents with Customer Community Plus users. After the contract documents are shared, Customer Community Plus users can access the documents through the Customer Community portal. Within the portal, they can perform a range of actions on the shared documents.")