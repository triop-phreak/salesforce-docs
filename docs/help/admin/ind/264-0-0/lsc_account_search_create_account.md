---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d59e9ba4282870047a032dcbbb4827e46b58e320b427237c1394265f8cb0359b
title: Create an Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_search_create_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_create_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c55feddab68330f862d17277425791202f956215acccaf27f9674e7b318a81cd
description: Maintain an accurate and up-to-date collection of various accounts by creating an account for new customers. Add information related to the account that enables further communication with the account owner. You can also add affiliation and specialty records for the account.
products:
  - Life Sciences
release: "264"
---
# Create an Account

Maintain an accurate and up-to-date collection of various accounts by creating an account for new customers. Add information related to the account that enables further communication with the account owner. You can also add affiliation and specialty records for the account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34862e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34862e66 ">To create an account:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34862e66 ">
              <p>Health Cloud Starter</p>
              <p>AND</p>
              <p>Life Sciences Core</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Life Sciences Field Sales Representative</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you create an account:

- Use advanced search to check if the account you want to create already exists. This prevents duplicate records.
- Make sure that your admin allows you to create an account through advanced search. For details, see [Customize Account Search Preferences](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_customize_account_search_preferences.htm&type&language=en_US).

To create an account:

1. From the App Launcher, find and select **Life Sciences Commercial** and then click the **Accounts** tab.
2. Complete advanced search to check if there are any matching results.
    
    If the required account isn't available and if your admin allows creating accounts after advanced search, proceed to create an account.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note If you selected healthcare organization (HCO) in the account type selection of advanced search, select whether it’s an HCO or a Sales record type. In the Life Sciences Cloud mobile app, you select the record type before adding the details.
3. Click **Create Account** and add account information.
    1. For healthcare professional (HCP) record type, add details like Account Name, and Phonetic Name. For HCO/Sales record type, add details like First Name, Last Name, and Phonetic Name. For business licenses, add details like License Number, and Compliance Scope.
    2. Select an appropriate provider type for the account.
    3. For **Status**, select whether the account is active, pending, or inactive.
4. Add address information.
    1. Add details like name, address, country code, city, state/province code, and zip/postal code, as needed.
    2. Select **Is Primary** if the provided address is the primary address to contact the account owner.
5. Create an affiliation.
    1. Click **New** and add details like related account and affiliation type.
    2. Add the affiliation to the account.
6. Create a specialty.
    1. Click **New** and add details like specialty name and specialty.
    2. Add the specialty to the account.
7. Click **Create Account**.

The account is created. If your admin has enabled data change request validation, the account is created only after the request is approved.

#### See Also

- [Affiliations](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations.htm&release=264.0.0&type=5 "Use Affiliations to understand and map the connections between Healthcare Professionals (HCPs) and Healthcare Organizations (HCOs). Mapping these relationships in the healthcare ecosystem provides insights that help you target your engagement and improve outcomes.")
- [Data Change Request](https://help.salesforce.com/s/articleView?id=ind.lsc_data_change_request.htm&release=264.0.0&type=5 "Use Data Change Request to manage how data changes are submitted, validated, and implemented across the Life Sciences Cloud for Customer Engagement app. Reduce manual corrections, prevent unapproved changes from being applied, and maintain data consistency across both web and mobile apps.")
- [_Salesforce Help:_ Create Care Specialty Records](https://help.salesforce.com/s/articleView?id=ind.lsc_create_care_specialties.htm&language=en_US)