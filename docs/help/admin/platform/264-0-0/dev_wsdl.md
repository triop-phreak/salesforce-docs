---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0d16ca36d25723cf3ea7173f900b7f4f74f0d794e6d1c389dc8707d90f3746f
title: Download API WSDL and Client Certificates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/dev_wsdl.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.dev_wsdl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe83528bce1bcdf9e7c2ba75fee0ff695bcea9435662a66844aebd4e168ba3f2
description: To integrate your applications with Salesforce using the API, download a Web Services Description Language (WSDL) document.
products:
  - Salesforce Platform
release: "264"
---
# Download API WSDL and Client Certificates

To integrate your applications with Salesforce using the API, download a Web Services Description Language (WSDL) document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10228e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e72 ">To download a WSDL:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

- **Enterprise WSDL**: Use this WSDL document to build an integration for a single org. The enterprise WSDL is strongly typed, which means that it contains objects and fields with specific data types, such as `int` and `string`.You must download and re-consume the enterprise WSDL document when changes are made to the custom objects or fields in an org or when you want to use a different version of the API.
- **Partner WSDL**: Use this WSDL to build an integration that works across multiple Salesforce orgs, regardless of their custom objects or fields. Typically, partners and ISVs use this WSDL. It’s loosely typed, which means that you work with name-value pairs of field names and values instead of specific data types.The partner WSDL document needs to be downloaded and consumed only once per version of the API.
- **Apex WSDL**: Use this WSDL to run or compile Apex in another environment.
- **Metadata WSDL**: Use this WSDL to migrate configuration changes between orgs or work with the customizations in your org as XML metadata files.

1. To download a WSDL document, navigate to Setup, enter API in the Quick Find box, then select **API**.
2. Download the appropriate WSDL:
    
    If you’re downloading an enterprise WSDL and you have managed packages installed in your org, click **Generate Enterprise WSDL**. Select the version of each installed package to include in the generated WSDL. By default, it is set to the latest installed versions of the packages. Otherwise, right-click the link for the appropriate WSDL document to save it to a local directory. In the menu, Internet Explorer users can choose **Save Target As**, while Google Chrome and Mozilla Firefox users can choose **Save Link As**.
3. On your computer, import the local copy of the WSDL document into your development environment. You can also select the default package versions without downloading a WSDL in the **Package Version Settings** section.
4. Optionally, you can download a certificate to authenticate Salesforce orgs. To download a certificate, navigate to Setup, enter API in the Quick Find box, then select **API**.
    
    Use this certificate for workflow outbound messaging. This certificate identifies that the request comes from Salesforce, not a specific user. If you want to use certificates to ensure secure connections using other Salesforce features, such as Apex callouts, use Salesforce certificates and key pairs.
5. In Client Certificate section, click **Manage API Client Certificate**.
6. In the API Client Certificate section, click the **API Client Certificate**.
7. Click **Download Certificate**. The .crt file is saved in the download location specified in your browser.
    
    You can then import the downloaded certificate into your application server and configure your application server to request the client certificate.

#### See Also

- [Certificates and Keys](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_about.htm&type=5&language=en_US)
- [Work With APIs](https://help.salesforce.com/s/articleView?id=platform.work_with_apis.htm&release=264.0.0&type=5 "Salesforce provides programmatic access to your org’s information using simple, powerful, and secure application programming interfaces.")
- [_Apex Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_dev_guide.htm)
- [_Metadata API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/)