---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d363dd2007a6516fd1abf466976bd8e084b34a8f5ac6a63d5df5c174d24ae7d9
title: Connect Salesforce And Anypoint Platform Using Tenant Relationship
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/connect_to_mulesoft_using_tenant_relationship.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.connect_to_mulesoft_using_tenant_relationship.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c08bbd7b276db35999dba41b91fa95edac8674c3b6edc6c277b8a5c7f61d1788
description: Establish a tenant relationship between your Anypoint Platform and Salesforce organization, and then turn on MuleSoft Direct capability supported in the Salesforce organization. Accept terms and conditions on the MuleSoft Direct setup page to view and deploy available integrations assets for your cloud.
products:
  - Industry Solutions
  - MuleSoft
release: "264"
---
# Connect Salesforce And Anypoint Platform Using Tenant Relationship

Establish a tenant relationship between your Anypoint Platform and Salesforce organization, and then turn on MuleSoft Direct capability supported in the Salesforce organization. Accept terms and conditions on the MuleSoft Direct setup page to view and deploy available integrations assets for your cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d598e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d598e54 ">To connect Salesforce and MuleSoft instances:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d598e54 ">
              <p>Salesforce Administrator profile</p>
              <p>AND</p>
              <p style="margin-bottom:0;">MuleSoft Administrator profile</p>
            </td>

          </tr>
        </tbody>
      </table>

[Establish a tenant relationship](https://docs.mulesoft.com/access-management/connecting-salesforce-orgs) between your Anypoint Platform organization and a trusted Salesforce organization.

## Turn On MuleSoft Direct Capability in Anypoint Platform

After you establish a tenant relationship between your Anypoint Platform organization and a trusted Salesforce organization, enable MuleSoft Direct in Anypoint Platform.

1. Sign in to Anypoint Platform using an account that has the root Organization Administrator permission.
    
    If you aren't the Anypoint Platform admin, contact your Anypoint Platform admin and ask for help.
2. In the navigation bar or the main Anypoint Platform page, click **Access Management**.
3. In the left navigation, select **Salesforce**.
    
    If your organization has at least one established tenant relationship with a Salesforce organization, a list of Salesforce orgs appears. This list shows the name, organization ID, and status of the tenant relationship connection.
4. In the section for the connected Salesforce organization to enable MuleSoft Direct for, select **Enable**.
5. Select the Anypoint Platform business groups that allow the connected Salesforce org to access pre-built apps, and then click **Save settings**.

After the Anypoint Platform admin provides the permissions, MuleSoft Direct capability is enabled in ‌Salesforce.

## Accept Terms and Conditions

Accept terms and conditions for at least one cloud to view its available integration assets.

1. In Setup, find and select **MuleSoft Direct**.
2. On the MuleSoft Direct Setup page, click **Get Started**.
3. Read and accept the terms and conditions, and then click **Save**.

Now you can view and deploy the integration assets for the cloud that you've access to.