---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3d0d0b18216682d8013b622e88a8556f1cf973855a024a482ec0945f61dfeb3
title: Configure an External Credential for Candid APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_configure_external_credential_candid.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_configure_external_credential_candid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56025adb1e0a009c9eaff00de483e733c9c835be83b1c89c6fbdae232e6c9782
description: Create an external credential that tells Salesforce how to authenticate to Candid APIs. The external credential stores your subscription keys as principals and adds the required subscription key request header.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Configure an External Credential for Candid APIs

Create an external credential that tells Salesforce how to authenticate to Candid APIs. The external credential stores your subscription keys as principals and adds the required subscription key request header.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12244e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12244e67 ">To turn on and configure external credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12244e67 ">Grantmaking Manager permission set</td>

          </tr>
        </tbody>
      </table>

Before you begin, obtain your Candid primary and secondary API subscription keys. See [Get a Candid API Subscription Key](https://help.salesforce.com/s/articleView?id=ind.grmk_get_candid_api_subscription_key.htm&release=264.0.0&type=5 "Before you can integrate the Candid Charity Check API with your Salesforce org, you need a Candid API subscription key.").

1. From Setup, in the Quick Find box, find and select **Named Credentials**.
2. Click **External Credentials**.
3. Click **New**.
4. Set these fields.
    1. Label: Candid Charity Check
    2. Name: Candid\_Charity\_Check
    3. Authentication Protocol: **Custom**
5. Save your changes.
6. On the External Credential page, next to **Principals**, click **New**.
    
    A principal contains parameters used to authenticate to an API and links the external credential to permission sets and profiles.
7. Set these fields.
    1. Parameter Name: Primary Key
    2. Sequence Number: 1
    3. Identity Type: **Named Principal**
8. In the Authentication Parameters section, click **Add**.
9. Set these fields.
    1. Name: SubscriptionKey
    2. Value: Enter your Candid primary API subscription key.
10. Save your changes.
11. Next to Principals, click **New**.
12. Set these fields.
    1. Parameter Name: Secondary Key
    2. Sequence Number: 2
    3. Identity Type: **Named Principal**
13. In the Authentication Parameters section, click **Add**.
14. Set these fields.
    1. Name: SubscriptionKey
    2. Value: Enter your Candid secondary API subscription key.
15. Save your changes.
16. Next to Custom Headers, click **New**.
    
    A custom header is a key-value pair included in the HTTP request header to provide additional information that the server can use to process the request.
17. Set these fields.
    
    1. Name: Subscription-Key
    2. Value: {!$Credential.Candid\_Charity\_Check.SubscriptionKey}
    3. Sequence Number: 1
    
    The value is a formula expression that retrieves the subscription key from the principal at run time.
18. Save your changes.